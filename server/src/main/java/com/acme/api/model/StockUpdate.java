package com.acme.api.model;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class StockUpdate {
    private final String symbol;
    private final String name;
    private final double price;
    private final double change;
    private final double changePercent;
    private final long timestamp;
}

