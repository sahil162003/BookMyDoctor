package com.sc.config;

import com.sc.entity.Admin;
import com.sc.reposistory.AdminReposistory;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;

@Configuration
@RequiredArgsConstructor
public class DefaultAdminConfig implements CommandLineRunner {

    private final AdminReposistory adminReposistory;

    @Override
    public void run(String... args) throws Exception {

        if (adminReposistory.count() == 0) {
            Admin admin = new Admin();
            admin.setAdminName("Super Admin");
            admin.setEmail("admin@gmail.com");
            admin.setPassword("admin123");

            adminReposistory.save(admin);
            System.out.println("✔ Default admin created successfully!");
        }
    }
}
