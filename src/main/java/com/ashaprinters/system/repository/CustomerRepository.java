package com.ashaprinters.system.repository;

import com.ashaprinters.system.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {
    // දත්ත Save කරන්න, හොයන්න අවශ්‍ය ඔක්කොම කෝඩ් ටික Spring Boot මඟින් මෙතනට ඔටෝ ලබා දෙනවා!
}