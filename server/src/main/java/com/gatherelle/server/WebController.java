package com.gatherelle.server;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class WebController {

    @GetMapping({
        "/",
        "/planners",
        "/inquiry",
        "/inquire",
        "/help",
        "/help-center",
        "/admin",
        "/admin/login",
        "/admin/signup",
        "/admin/profile",
        "/admin/inquiries/{id}"
    })
    public String forwardToReact() {

        return "forward:/index.html";
    }
}
