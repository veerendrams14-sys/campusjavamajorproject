package com.example.campus.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.campus.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByName(String name);
}