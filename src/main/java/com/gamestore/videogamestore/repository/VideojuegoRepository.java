package com.gamestore.videogamestore.repository;

import com.gamestore.videogamestore.model.VideojuegoModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VideojuegoRepository extends JpaRepository<VideojuegoModel, Long> {
}
