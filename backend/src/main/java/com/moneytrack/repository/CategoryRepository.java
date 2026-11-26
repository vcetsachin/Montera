package com.moneytrack.repository;
import com.moneytrack.entity.Category;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface CategoryRepository extends JpaRepository<Category,Long>{ List<Category> findAllByUserIdOrderByName(Long userId); boolean existsByUserIdAndNameIgnoreCase(Long userId,String name); Optional<Category> findByIdAndUserId(Long id,Long userId); }
