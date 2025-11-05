package com.hangman.game;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.List;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/submit-score")
public class ScoreServlet extends HttpServlet {
    private static final List<String> scores = new ArrayList<>();

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws IOException {
        String name = request.getParameter("name");
        String result = request.getParameter("result");
        scores.add(name + " - " + result);
        response.getWriter().write("OK");
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws IOException {
        response.setContentType("application/json");
        PrintWriter out = response.getWriter();
        out.write("[");
        for (int i = 0; i < scores.size(); i++) {
            out.write("\"" + scores.get(i) + "\"");
            if (i < scores.size() - 1) out.write(",");
        }
        out.write("]");
    }
}
