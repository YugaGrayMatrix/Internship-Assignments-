export function helloOwner(req, res) {
  const { user } = req.body;
  try {
    return res.send(`hello ${user}`);
  } catch (error) {
    return res.status(404).send("Error", error.message)
  }
}