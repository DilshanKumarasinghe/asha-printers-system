package com.ashaprinters.system.repository;

import com.ashaprinters.system.entity.PrintOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PrintOrderRepository extends JpaRepository<PrintOrder, Long> {
    // Print Orders ඩේටාබේස් එකට සේව් කරන්නයි, ගන්නයි මේක ඇති.
}