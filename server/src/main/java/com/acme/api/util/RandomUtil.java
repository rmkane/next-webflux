package com.acme.api.util;

import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

/**
 * Thread-safe utility class for random operations.
 */
public class RandomUtil {

    /**
     * Gets a random element from the given list in a thread-safe manner.
     * Uses ThreadLocalRandom which is thread-safe and performs better than
     * synchronized Random in concurrent environments.
     *
     * @param list the list to select from
     * @param <T>  the type of elements in the list
     * @return a random element from the list
     * @throws IllegalArgumentException if the list is null or empty
     */
    public static <T> T getRandomElement(List<T> list) {
        if (list == null || list.isEmpty()) {
            throw new IllegalArgumentException("List cannot be null or empty");
        }
        int randomIndex = ThreadLocalRandom.current().nextInt(list.size());
        return list.get(randomIndex);
    }

    /**
     * Gets a random index from the given list size in a thread-safe manner.
     *
     * @param size the size of the list
     * @return a random index between 0 (inclusive) and size (exclusive)
     * @throws IllegalArgumentException if size is less than or equal to 0
     */
    public static int getRandomIndex(int size) {
        if (size <= 0) {
            throw new IllegalArgumentException("Size must be greater than 0");
        }
        return ThreadLocalRandom.current().nextInt(size);
    }

    /**
     * Gets a random double value between 0.0 (inclusive) and 1.0 (exclusive) in a thread-safe manner.
     *
     * @return a random double value
     */
    public static double getRandomDouble() {
        return ThreadLocalRandom.current().nextDouble();
    }

    /**
     * Gets a random double value between min (inclusive) and max (exclusive) in a thread-safe manner.
     *
     * @param min the minimum value (inclusive)
     * @param max the maximum value (exclusive)
     * @return a random double value between min and max
     * @throws IllegalArgumentException if min >= max
     */
    public static double getRandomDouble(double min, double max) {
        if (min >= max) {
            throw new IllegalArgumentException("Min must be less than max");
        }
        return ThreadLocalRandom.current().nextDouble(min, max);
    }
}

