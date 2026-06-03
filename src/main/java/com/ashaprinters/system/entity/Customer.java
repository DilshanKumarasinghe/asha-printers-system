package com.ashaprinters.system.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "customers")
@Getter
@Setter
@NoArgsConstructor
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String phone;
    private String address;

    // One Customer can have Many Print Orders. 
    // 'mappedBy' කියන්නේ මේ සම්බන්ධය පාලනය කරන්නේ PrintOrder පැත්තෙන් බවයි.
    // 'cascade' මඟින් පාරිභෝගිකයෙක්ව මකා දැමුවොත් ඔහුගේ ඇණවුම්ද ස්වයංක්‍රීයව මැකී යයි.
    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<PrintOrder> printOrders = new ArrayList<>();
}