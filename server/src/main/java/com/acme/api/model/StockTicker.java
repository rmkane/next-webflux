package com.acme.api.model;

import lombok.Getter;
import lombok.Setter;

@Getter
public class StockTicker {
    private final String symbol;
    private final String name;
    @Setter
    private double price;
    private final double initialPrice;

    public StockTicker(String symbol, String name, double price) {
        this.symbol = symbol;
        this.name = name;
        this.price = price;
        this.initialPrice = price;
    }
}

