"use strict";

/* ==========================================================
   L'ÉTERNEL STORE
   NEWSLETTER SIGN-UP
   Stores subscriber consent records in Firestore.
========================================================== */

(function initializeNewsletter() {
    const form = document.getElementById("newsletter-form");
    const emailInput = document.getElementById("newsletter-email");
    const feedback = document.getElementById("newsletter-feedback");

    if (!form || !emailInput || !feedback) {
        return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    const defaultButtonText = submitButton
        ? submitButton.textContent.trim()
        : "Subscribe";

    function showFeedback(message, state) {
        feedback.textContent = message;
        feedback.dataset.state = state || "info";
        feedback.hidden = false;
    }

    function setSubmitting(isSubmitting) {
        if (submitButton) {
            submitButton.disabled = isSubmitting;
            submitButton.textContent = isSubmitting
                ? "Subscribing…"
                : defaultButtonText;
        }

        form.setAttribute("aria-busy", isSubmitting ? "true" : "false");
    }

    async function createSubscriberId(email) {
        if (
            !window.crypto ||
            !window.crypto.subtle ||
            typeof window.TextEncoder !== "function"
        ) {
            throw new Error("Secure email hashing is not available in this browser.");
        }

        const encodedEmail = new window.TextEncoder().encode(email);
        const digest = await window.crypto.subtle.digest(
            "SHA-256",
            encodedEmail
        );

        return Array.from(new Uint8Array(digest))
            .map(function (byte) {
                return byte.toString(16).padStart(2, "0");
            })
            .join("");
    }

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        const email = String(emailInput.value || "")
            .trim()
            .toLowerCase();

        if (!email) {
            emailInput.focus();
            return;
        }

        const firestore = window.FirebaseServices &&
            window.FirebaseServices.db;

        if (!firestore || !window.firebase || !window.firebase.firestore) {
            showFeedback(
                "Newsletter sign-up is temporarily unavailable. Please try again later.",
                "error"
            );
            return;
        }

        setSubmitting(true);
        feedback.hidden = true;

        try {
            const subscriberId = await createSubscriberId(email);
            const subscriberRef = firestore
                .collection("newsletterSubscribers")
                .doc(subscriberId);

            await subscriberRef.set({
                email: email,
                status: "active",
                source: "website",
                subscribedAt: window.firebase.firestore.FieldValue.serverTimestamp()
            });

            form.reset();

            showFeedback(
                "Thank you — you're subscribed to L'ÉTERNEL updates.",
                "success"
            );
        } catch (error) {
            console.error("[Newsletter] Subscription failed:", error);

            if (error && error.code === "permission-denied") {
                showFeedback(
                    "This email may already be subscribed. If not, please try again later.",
                    "error"
                );
            } else {
                showFeedback(
                    "We couldn't save your subscription right now. Please check your connection and try again.",
                    "error"
                );
            }
        } finally {
            setSubmitting(false);
        }
    });
})();
