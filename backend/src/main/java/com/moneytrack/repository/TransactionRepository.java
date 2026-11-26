package com.moneytrack.repository;
import com.moneytrack.entity.Transaction;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface TransactionRepository extends JpaRepository<Transaction,Long>{ List<Transaction> findAllByUserIdOrderByDateDesc(Long userId); Optional<Transaction> findByIdAndUserId(Long id,Long userId); }
