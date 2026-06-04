package com.ashaprinters.system.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "inventory_items")
@Getter
@Setter
@NoArgsConstructor
public class InventoryItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // භාණ්ඩයේ නම (උදා: A4 Paper, Black Toner)
    private String itemName; 
    
    // දැනට තියෙන ප්‍රමාණය
    private Integer quantity; 
    
    // මනින ඒකකය (උදා: Reams, Bottles, Pieces)
    private String unit; 
}