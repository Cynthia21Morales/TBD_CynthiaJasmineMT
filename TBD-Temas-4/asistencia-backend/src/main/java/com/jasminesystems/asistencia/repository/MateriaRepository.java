package com.jasminesystems.asistencia.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jasminesystems.asistencia.model.Materia;

public interface MateriaRepository extends JpaRepository<Materia, Long> {
    
}