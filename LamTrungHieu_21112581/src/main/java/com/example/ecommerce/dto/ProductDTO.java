package com.example.ecommerce.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class ProductDTO {

    @NotBlank
    private String name;

    @NotNull
    @Min(1)
    private BigDecimal price;

    @NotNull
    @Min(0)
    private Integer quantity;

    private String description;

    private String imageUrl;

    @NotNull
    private Long categoryId;
}

