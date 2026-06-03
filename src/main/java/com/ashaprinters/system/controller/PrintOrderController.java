package com.ashaprinters.system.controller;

import com.ashaprinters.system.entity.Customer;
import com.ashaprinters.system.entity.PrintOrder;
import com.ashaprinters.system.repository.CustomerRepository;
import com.ashaprinters.system.repository.PrintOrderRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin
@RestController
@RequestMapping("/api/orders")
public class PrintOrderController {

    private final PrintOrderRepository printOrderRepository;
    private final CustomerRepository customerRepository;

    public PrintOrderController(PrintOrderRepository printOrderRepository, CustomerRepository customerRepository) {
        this.printOrderRepository = printOrderRepository;
        this.customerRepository = customerRepository;
    }

    // 1. අලුත් ඇණවුමක් දැමීම (POST)
    @PostMapping("/customer/{customerId}")
    public ResponseEntity<PrintOrder> createOrder(@PathVariable Long customerId, @RequestBody PrintOrder printOrder) {
        Optional<Customer> customerOptional = customerRepository.findById(customerId);
        if (customerOptional.isPresent()) {
            printOrder.setCustomer(customerOptional.get());
            // අලුත් ඕඩරයක් දාද්දි Status එක දීලා නැත්නම් ඔටෝම 'Pending' කියලා වැටෙන්න හැදුවා
            if (printOrder.getStatus() == null || printOrder.getStatus().isEmpty()) {
                printOrder.setStatus("Pending"); 
            }
            return ResponseEntity.ok(printOrderRepository.save(printOrder));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // 2. සියලුම ඇණවුම් බැලීම (GET)
    @GetMapping
    public List<PrintOrder> getAllOrders() {
        return printOrderRepository.findAll();
    }

    // 3. ඇණවුමක් Edit/Update කිරීම සහ Status මාරු කිරීම (PUT)
    @PutMapping("/{id}")
    public ResponseEntity<PrintOrder> updateOrder(@PathVariable Long id, @RequestBody PrintOrder orderDetails) {
        Optional<PrintOrder> optionalOrder = printOrderRepository.findById(id);
        if (optionalOrder.isPresent()) {
            PrintOrder existingOrder = optionalOrder.get();
            existingOrder.setDescription(orderDetails.getDescription());
            existingOrder.setQuantity(orderDetails.getQuantity());
            existingOrder.setTotalAmount(orderDetails.getTotalAmount());
            existingOrder.setStatus(orderDetails.getStatus()); // Status එකත් අලුත් වෙනවා
            return ResponseEntity.ok(printOrderRepository.save(existingOrder));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // 4. ඇණවුමක් Delete කිරීම (DELETE)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrder(@PathVariable Long id) {
        if (printOrderRepository.existsById(id)) {
            printOrderRepository.deleteById(id);
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}