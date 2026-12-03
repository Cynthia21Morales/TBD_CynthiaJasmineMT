package com.jasminesystems.asistencia.model;

import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "asistencia")
public class Asistencia {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_asistencia;

    private Long idDocente;
    private LocalDate fecha;
    private LocalTime hora_detectada;
    private String estado;

    // Getters y Setters
    public Long getId_asistencia() { return id_asistencia; }
    public void setId_asistencia(Long id_asistencia) { this.id_asistencia = id_asistencia; }

    public Long getIdDocente() { return idDocente; }
    public void setIdDocente(Long idDocente) { this.idDocente = idDocente; }

    public LocalDate getFecha() { return fecha; }
    public void setFecha(LocalDate fecha) { this.fecha = fecha; }

    public LocalTime getHora_detectada() { return hora_detectada; }
    public void setHora_detectada(LocalTime hora_detectada) { this.hora_detectada = hora_detectada; }

    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
}