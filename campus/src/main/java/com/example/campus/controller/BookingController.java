package com.example.campus.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.campus.entity.Booking;
import com.example.campus.service.BookingService;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService service;

    public BookingController(BookingService service) {
        this.service = service;
    }

    // ✅ CREATE BOOKING
    @PostMapping
    public Booking addBooking(@RequestBody Booking b) {
        return service.addBooking(b);
    }

    // ✅ GET ALL BOOKINGS (ADMIN)
    @GetMapping
    public List<Booking> getAll() {
        return service.getAll();
    }

    // ✅ GET USER BOOKINGS
    @GetMapping("/user/{name}")
    public List<Booking> getUserBookings(@PathVariable String name) {
        return service.getByUser(name);
    }

    // ✅ UPDATE STATUS (FIXED)
    @PutMapping("/{id}")
    public Booking updateStatus(@PathVariable Long id, @RequestParam String status) {
        return service.updateStatus(id, status);
    }

    // ✅ DELETE BOOKING (FIXED)
    @DeleteMapping("/{id}")
    public String deleteBooking(@PathVariable Long id) {
        service.deleteBooking(id);
        return "Deleted Successfully";
    }
}