package com.sc.reposistory;

import com.sc.entity.Users;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserReposistory extends JpaRepository<Users,Integer> {
    boolean existsByEmail(String email);

    boolean existsByPhoneNumber(Long phoneNumber);

    Users findByEmail(String email);
}
