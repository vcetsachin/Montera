package com.moneytrack.repository;
import com.moneytrack.entity.Bill;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface BillRepository extends JpaRepository<Bill,Long>{ List<Bill> findAllByUserIdOrderByDateDesc(Long userId); Optional<Bill> findByIdAndUserId(Long id,Long userId); }
