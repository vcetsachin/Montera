package com.moneytrack.controller;

import com.moneytrack.entity.*;
import com.moneytrack.repository.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.*;
import java.time.*;
import java.io.IOException;

@RestController
@RequestMapping("/api")
public class ApiController {
    private final UserRepository users;
    private final TransactionRepository txs;
    private final BudgetRepository budgets;
    private final CategoryRepository categories;
    private final BillRepository bills;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public ApiController(UserRepository u, TransactionRepository t, BudgetRepository b, CategoryRepository c, BillRepository bi) {
        users = u;
        txs = t;
        budgets = b;
        categories = c;
        bills = bi;
    }

    private User user(Long id) {
        return users.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
    }

    private Map<String, Object> userDto(User u) {
        return Map.of("id", u.getId(), "name", u.getName(), "email", u.getEmail());
    }

    @PostMapping("/auth/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> x) {
        String name = x.getOrDefault("name", "").trim(), email = x.getOrDefault("email", "").trim().toLowerCase(), pw = x.getOrDefault("password", "");
        if (name.isBlank() || email.isBlank() || pw.length() < 8)
            return ResponseEntity.badRequest().body(Map.of("message", "Name, email and password (minimum 8 characters) are required."));
        if (users.findByEmail(email).isPresent())
            return ResponseEntity.status(409).body(Map.of("message", "Email already registered."));
        User u = new User();
        u.setName(name);
        u.setEmail(email);
        u.setPasswordHash(encoder.encode(pw));
        return ResponseEntity.ok(userDto(users.save(u)));
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> x) {
        User u = users.findByEmail(x.getOrDefault("email", "").trim().toLowerCase()).orElse(null);
        if (u == null || !encoder.matches(x.getOrDefault("password", ""), u.getPasswordHash()))
            return ResponseEntity.status(401).body(Map.of("message", "Invalid email or password."));
        return ResponseEntity.ok(userDto(u));
    }

    @GetMapping("/transactions")
    public List<Map<String, Object>> transactions(@RequestParam Long userId) {
        return txs.findAllByUserIdOrderByDateDesc(userId).stream().map(this::txDto).toList();
    }

    private Map<String, Object> txDto(Transaction t) {
        return Map.of("id", t.getId(), "title", t.getTitle(), "amount", t.getAmount(), "type", t.getType(), "category", t.getCategory(), "date", t.getDate().toString());
    }

    @PostMapping("/transactions")
    public ResponseEntity<?> addTx(@RequestParam Long userId, @RequestBody Map<String, Object> x) {
        Transaction t = new Transaction();
        t.setUser(user(userId));
        fillTx(t, x);
        return ResponseEntity.ok(txDto(txs.save(t)));
    }

    @PutMapping("/transactions/{id}")
    public ResponseEntity<?> updateTx(@PathVariable Long id, @RequestParam Long userId, @RequestBody Map<String, Object> x) {
        Transaction t = txs.findByIdAndUserId(id, userId).orElseThrow(() -> new RuntimeException("Transaction not found"));
        fillTx(t, x);
        return ResponseEntity.ok(txDto(txs.save(t)));
    }

    private void fillTx(Transaction t, Map<String, Object> x) {
        String type = String.valueOf(x.get("type"));
        if (!List.of("income", "expense").contains(type))
            throw new IllegalArgumentException("Invalid transaction type");
        t.setTitle(String.valueOf(x.get("title")));
        t.setAmount(Double.valueOf(x.get("amount").toString()));
        t.setType(type);
        t.setCategory(String.valueOf(x.get("category")));
        t.setDate(LocalDate.parse(String.valueOf(x.get("date"))));
    }

    @DeleteMapping("/transactions/{id}")
    public ResponseEntity<?> deleteTx(@PathVariable Long id, @RequestParam Long userId) {
        Transaction t = txs.findByIdAndUserId(id, userId).orElseThrow(() -> new RuntimeException("Transaction not found"));
        txs.delete(t);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/budgets")
    public Map<String, Object> getBudget(@RequestParam Long userId, @RequestParam String month) {
        return budgets.findByUserIdAndMonth(userId, month).map(b -> Map.<String, Object>of("id", b.getId(), "month", b.getMonth(), "amount", b.getAmount())).orElse(Map.of("month", month, "amount", 0));
    }

    @PutMapping("/budgets")
    public Map<String, Object> putBudget(@RequestParam Long userId, @RequestBody Map<String, Object> x) {
        String month = String.valueOf(x.get("month"));
        Budget b = budgets.findByUserIdAndMonth(userId, month).orElseGet(Budget::new);
        b.setUser(user(userId));
        b.setMonth(month);
        b.setAmount(Double.valueOf(x.get("amount").toString()));
        b = budgets.save(b);
        return Map.of("id", b.getId(), "month", b.getMonth(), "amount", b.getAmount());
    }

    @GetMapping("/categories")
    public List<Map<String, Object>> getCategories(@RequestParam Long userId) {
        return categories.findAllByUserIdOrderByName(userId).stream().map(c -> Map.<String, Object>of("id", c.getId(), "name", c.getName())).toList();
    }

    @PostMapping("/categories")
    public ResponseEntity<?> addCategory(@RequestParam Long userId, @RequestBody Map<String, String> x) {
        String name = x.getOrDefault("name", "").trim();
        if (name.isBlank()) return ResponseEntity.badRequest().body(Map.of("message", "Category name is required"));
        if (categories.existsByUserIdAndNameIgnoreCase(userId, name))
            return ResponseEntity.status(409).body(Map.of("message", "Category already exists"));
        Category c = new Category();
        c.setUser(user(userId));
        c.setName(name);
        c = categories.save(c);
        return ResponseEntity.ok(Map.of("id", c.getId(), "name", c.getName()));
    }

    @GetMapping("/bills")
    public List<Map<String, Object>> getBills(@RequestParam Long userId) {
        return bills.findAllByUserIdOrderByDateDesc(userId).stream().map(x -> Map.<String, Object>of("id", x.getId(), "title", x.getTitle(), "amount", x.getAmount(), "date", x.getDate().toString(), "fileName", x.getFileName())).toList();
    }

    @PostMapping(value = "/bills", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> addBill(@RequestParam Long userId, @RequestParam String title, @RequestParam Double amount, @RequestParam String date, @RequestPart MultipartFile file) throws IOException {
        if (file.isEmpty() || !"application/pdf".equalsIgnoreCase(file.getContentType()) || file.getSize() > 10 * 1024 * 1024)
            return ResponseEntity.badRequest().body(Map.of("message", "Upload a PDF smaller than 10 MB."));
        Bill b = new Bill();
        b.setUser(user(userId));
        b.setTitle(title);
        b.setAmount(amount);
        b.setDate(LocalDate.parse(date));
        b.setFileName(file.getOriginalFilename());
        b.setContentType("application/pdf");
        b.setFileData(file.getBytes());
        b = bills.save(b);
        return ResponseEntity.ok(Map.of("id", b.getId(), "title", b.getTitle()));
    }

    @GetMapping("/bills/{id}/file")
    public ResponseEntity<byte[]> billFile(@PathVariable Long id, @RequestParam Long userId) {
        Bill b = bills.findByIdAndUserId(id, userId).orElseThrow(() -> new RuntimeException("Bill not found"));
        return ResponseEntity.ok().contentType(MediaType.APPLICATION_PDF).header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + b.getFileName() + "\"").body(b.getFileData());
    }

    @DeleteMapping("/bills/{id}")
    public ResponseEntity<?> deleteBill(@PathVariable Long id, @RequestParam Long userId) {
        Bill b = bills.findByIdAndUserId(id, userId).orElseThrow(() -> new RuntimeException("Bill not found"));
        bills.delete(b);
        return ResponseEntity.noContent().build();
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<?> runtime(RuntimeException e) {
        return ResponseEntity.badRequest().body(Map.of("message", e.getMessage() == null ? "Request failed" : e.getMessage()));
    }
}
