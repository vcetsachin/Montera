package com.moneytrack.repository;
import com.moneytrack.entity.Budget;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface BudgetRepository extends JpaRepository<Budget,Long>{ Optional<Budget> findByUserIdAndMonth(Long userId,String month); List<Budget> findAllByUserId(Long userId); }
