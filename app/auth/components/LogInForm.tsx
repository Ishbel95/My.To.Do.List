"use client";
export default function LogInForm() {
  return (
    <form>
      <h1>Log In to continue</h1>
      <div>
        <label htmlFor="email">Email:</label>
        <input type="email" name="email" id="email" />
      </div>
      <div>
        <label htmlFor="password">Password:</label>
        <input type="password" name="password" id="password" />
      </div>
      <button type="submit">Log In</button>
    </form>
  );
}
