const sshubSession = new Map();
const SESSION_TTL = 15 * 60 * 1000; // Automatically deletes after 15 minutes

export function setPortalSession(userId, password,student) {
    const key = userId.toString();

    // If the user logs in again before the old timer finishes, reset the timer
    if (sshubSession.has(key)) {
        clearTimeout(sshubSession.get(key).timer);
    }

    const timer = setTimeout(() => {
        sshubSession.delete(key);
        console.log(`Session expired and cleared for user: ${key}`);
    }, SESSION_TTL);

    sshubSession.set(key, {
        password,
        isLoggedIn: true,
        student,
        timer
    });
}

export function getPortalSession(userId) {
    return sshubSession.get(userId.toString()) || null;
}

export function clearPortalSession(userId) {
    const key = userId.toString();
    if (sshubSession.has(key)) {
        clearTimeout(sshubSession.get(key).timer);
        sshubSession.delete(key);
    }
}
