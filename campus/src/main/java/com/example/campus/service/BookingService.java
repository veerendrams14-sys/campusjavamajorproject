package com.example.campus.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.campus.entity.Booking;
import com.example.campus.repository.BookingRepository;

@Service
public class BookingService {

    private final BookingRepository repo;

    public BookingService(BookingRepository repo) {
        this.repo = repo;
    }

    // CREATE
    public Booking addBooking(Booking b) {
        b.setStatus("PENDING");
        return repo.save(b);
    }

    // READ ALL
    public List<Booking> getAll() {
        return repo.findAll();
    }

    // READ USER
    public List<Booking> getByUser(String name) {
        return repo.findByName(name);
    }

    // UPDATE STATUS (FIXED)
    public Booking updateStatus(Long id, String status) {
        Booking b = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        b.setStatus(status);
        return repo.save(b);
    }

    // DELETE (FIXED)
    public void deleteBooking(Long id) {
        if (!repo.existsById(id)) {
            throw new RuntimeException("Booking not found");
        }
        repo.deleteById(id);
    }
}