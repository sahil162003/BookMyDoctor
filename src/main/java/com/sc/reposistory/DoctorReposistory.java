package com.sc.reposistory;

import com.sc.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DoctorReposistory extends JpaRepository<Doctor,Integer> {
    @Query("""
       SELECT d FROM Doctor d
       WHERE REPLACE(LOWER(d.doctorName), '.', '') LIKE LOWER(CONCAT('%', REPLACE(:keyword, '.', ''), '%'))
          OR LOWER(d.specialization) LIKE LOWER(CONCAT('%', :keyword, '%'))
          OR LOWER(d.city) LIKE LOWER(CONCAT('%', :keyword, '%'))
       """)
    List<Doctor> searchDoctors(String keyword);

    Doctor findByEmail(String email);
}
