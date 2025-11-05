package com.hangman.game;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.*;
import java.util.*;

public class HangmanServlet extends HttpServlet {
    private static final String[] WORDS = {
        "laptop", "forest", "camera", "pillow", "notebook", "ladder", "engine"
    };
    private static final int MAX_ATTEMPTS = 6;

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        HttpSession session = req.getSession();

        String word = WORDS[new Random().nextInt(WORDS.length)];
        session.setAttribute("word", word);
        session.setAttribute("guessed", new HashSet<Character>());
        session.setAttribute("attempts", 0);

        resp.setContentType("application/json");
        resp.getWriter().write("{\"wordLength\":" + word.length() + "}");
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        HttpSession session = req.getSession();

        String word = (String) session.getAttribute("word");
        @SuppressWarnings("unchecked")
        Set<Character> guessed = (Set<Character>) session.getAttribute("guessed");
        int attempts = (int) session.getAttribute("attempts");

        char guess = req.getParameter("guess").toLowerCase().charAt(0);
        guessed.add(guess);

        if (!word.contains(String.valueOf(guess))) {
            attempts++;
            session.setAttribute("attempts", attempts);
        }

        boolean isWon = word.chars().allMatch(c -> c == ' ' || guessed.contains((char) c));
        boolean isLost = attempts >= MAX_ATTEMPTS;

        StringBuilder display = new StringBuilder();
        for (char c : word.toCharArray()) {
            display.append(c == ' ' ? " " : (guessed.contains(c) ? c : "_"));
        }

        resp.setContentType("application/json");
        resp.getWriter().write("{\"word\":\"" + display + "\",\"attempts\":" + attempts +
                ",\"isWon\":" + isWon + ",\"isLost\":" + isLost + "}");
    }
}
