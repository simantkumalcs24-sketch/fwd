export const updateStreak = async (req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  const user = req.user;

  if (user.lastActiveDate !== today) {
    const diff = (new Date(today) - new Date(user.lastActiveDate)) / 86400000;
    user.streak = diff === 1 ? user.streak + 1 : 1;
    user.lastActiveDate = today;
    await user.save();
  }

  res.json({ streak: user.streak });
};
