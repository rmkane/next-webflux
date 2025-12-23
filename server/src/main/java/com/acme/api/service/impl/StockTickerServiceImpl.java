package com.acme.api.service.impl;

import com.acme.api.model.StockTicker;
import com.acme.api.model.StockUpdate;
import com.acme.api.service.StockTickerService;
import com.acme.api.util.RandomUtil;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;

import java.time.Duration;
import java.util.*;

@Service
public class StockTickerServiceImpl implements StockTickerService {

    private static final List<StockTicker> TICKERS = Arrays.asList(
            new StockTicker("AAPL", "Apple Inc.", 175.50),
            new StockTicker("GOOGL", "Alphabet Inc.", 142.30),
            new StockTicker("MSFT", "Microsoft Corp.", 378.85),
            new StockTicker("AMZN", "Amazon.com Inc.", 151.20),
            new StockTicker("TSLA", "Tesla Inc.", 248.90),
            new StockTicker("META", "Meta Platforms Inc.", 485.60),
            new StockTicker("NVDA", "NVIDIA Corp.", 875.40),
            new StockTicker("JPM", "JPMorgan Chase", 195.75),
            new StockTicker("V", "Visa Inc.", 275.30),
            new StockTicker("JNJ", "Johnson & Johnson", 162.80),
            new StockTicker("WMT", "Walmart Inc.", 165.40),
            new StockTicker("MA", "Mastercard Inc.", 445.20)
    );

    /**
     * Updates a ticker's price and creates a StockUpdate.
     * The change and changePercent are calculated from the initial price
     * (total change since service started).
     * 
     * @param ticker the ticker to update
     * @return a StockUpdate with the new price and calculated changes
     */
    private StockUpdate updateTicker(StockTicker ticker) {
        // Generate a price change (-5% to +5%)
        double changePercent = (RandomUtil.getRandomDouble() - 0.5) * 0.1;
        double previousPrice = ticker.getPrice();
        double newPrice = previousPrice * (1 + changePercent);
        
        // Update the ticker's price
        ticker.setPrice(newPrice);
        
        // Calculate change and change percent from initial price
        // (total change since the service started)
        double change = newPrice - ticker.getInitialPrice();
        double changePercentFromInitial = (change / ticker.getInitialPrice()) * 100;
        
        return new StockUpdate(
                ticker.getSymbol(),
                ticker.getName(),
                newPrice,
                change,
                changePercentFromInitial,
                System.currentTimeMillis()
        );
    }

    @Override
    public Flux<StockUpdate> streamUpdates() {
        return Flux.interval(Duration.ofSeconds(2))
                .map(sequence -> {
                    // Randomly select a ticker to update
                    StockTicker ticker = RandomUtil.getRandomElement(TICKERS);
                    return updateTicker(ticker);
                });
    }

    @Override
    public List<StockTicker> getAllTickers() {
        return new ArrayList<>(TICKERS);
    }
}

