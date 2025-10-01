$(document).ready(function () {
  // Login Validation
  $("#loginForm").validate({
    submitHandler: function (form) {
      const username = $("input[name='username']").val();
      const password = $("input[name='password']").val();

      if (username === "admin" && password === "12345") {
        localStorage.setItem("username", username);
        window.location.href = "landing.html";
      } else {
        alert("⚠️ Wrong credentials, landlubber!");
      }
    }
  });

  // Registration Validation
  $("#registerForm").validate({
    rules: {
      password: { minlength: 5 },
      confirmpassword: { equalTo: "input[name='password']" }
    },
    messages: {
      fullname: "Enter your full pirate name",
      email: "Enter a valid email",
      password: {
        required: "Password is required",
        minlength: "Password must be at least 5 characters"
      },
      confirmpassword: {
        required: "Please confirm your password",
        equalTo: "Passwords don’t match"
      }
    },
    submitHandler: function (form) {
      alert("🎉 Registration complete! You can now log in.");
      window.location.href = "index.html";
    }
  });
});