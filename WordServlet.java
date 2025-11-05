package com.hangman.game;

import jakarta.servlet.http.*;
import jakarta.servlet.annotation.*;
import java.io.*;
import java.util.*;

@WebServlet("/get-word")
public class WordServlet extends HttpServlet {
    private static final List<String> WORDS = Arrays.asList(
        "pencil", "window", "garden", "planet", "bridge", "castle", "bottle"
    );

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws IOException {
        response.setContentType("application/json");
        String word = WORDS.get(new Random().nextInt(WORDS.size()));
        response.getWriter().write("{\"word\": \"" + word + "\"}");
    }
}
