export function helloAdmin(req, res) {
  const { name } = req.params;

  try {
    return res.send(`Hello ${name}`);
  } catch (error) {
    return res.status(400).send("Error", error.message)
  }
}