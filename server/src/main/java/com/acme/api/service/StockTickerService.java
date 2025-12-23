package com.acme.api.service;

import reactor.core.publisher.Flux;

import java.util.List;

import com.acme.api.model.StockTicker;
import com.acme.api.model.StockUpdate;

public interface StockTickerService {
    Flux<StockUpdate> streamUpdates();

    List<StockTicker> getAllTickers();
}
