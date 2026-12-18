package com.example.signusbackend.config;

import org.springframework.context.annotation.Configuration;

@Configuration
public class DotenvConfig {

    static {
        io.github.cdimascio.dotenv.Dotenv dotenv = io.github.cdimascio.dotenv.Dotenv
        .configure()
        .directory(System.getProperty("user.dir"))
        .ignoreIfMissing().load();
        dotenv.entries().forEach(entry ->
                System.setProperty(entry.getKey(), entry.getValue())
        );
    }
    
}
