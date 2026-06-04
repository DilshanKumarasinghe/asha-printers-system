package com.ashaprinters.system.controller;

import com.ashaprinters.system.entity.InventoryItem;
import com.ashaprinters.system.repository.InventoryItemRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin
@RestController
@RequestMapping("/api/inventory")
public class InventoryItemController {

    private final InventoryItemRepository inventoryRepository;

    public InventoryItemController(InventoryItemRepository inventoryRepository) {
        this.inventoryRepository = inventoryRepository;
    }

    // 1. අලුත් භාණ්ඩයක් එකතු කිරීම (POST)
    @PostMapping
    public InventoryItem addItem(@RequestBody InventoryItem item) {
        return inventoryRepository.save(item);
    }

    // 2. තොග ලැයිස්තුව ගැනීම (GET)
    @GetMapping
    public List<InventoryItem> getAllItems() {
        return inventoryRepository.findAll();
    }

    // 3. තොගය යාවත්කාලීන කිරීම (PUT)
    @PutMapping("/{id}")
    public ResponseEntity<InventoryItem> updateItem(@PathVariable Long id, @RequestBody InventoryItem itemDetails) {
        Optional<InventoryItem> optionalItem = inventoryRepository.findById(id);
        if (optionalItem.isPresent()) {
            InventoryItem existingItem = optionalItem.get();
            existingItem.setItemName(itemDetails.getItemName());
            existingItem.setQuantity(itemDetails.getQuantity());
            existingItem.setUnit(itemDetails.getUnit());
            return ResponseEntity.ok(inventoryRepository.save(existingItem));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // 4. භාණ්ඩයක් මකා දැමීම (DELETE)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteItem(@PathVariable Long id) {
        if (inventoryRepository.existsById(id)) {
            inventoryRepository.deleteById(id);
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}