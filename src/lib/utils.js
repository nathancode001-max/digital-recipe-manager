export function formatDate(dateString) {
    // format data nicely
    // example: from this 👉 2026-08-04T20:57:12.041+00:00 to this 👉 May 20, 2025
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    })
}