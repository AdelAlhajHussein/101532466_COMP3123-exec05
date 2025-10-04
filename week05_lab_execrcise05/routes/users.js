const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

/*
- Return all details from user.json file to client as JSON format
*/
router.get('/profile', (req, res) => {
  const dataPath = path.join(__dirname, '../user.json');
  const userData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  res.json(userData);
});

/*
- Modify /login router to accept username and password as JSON body parameter
- Read data from user.json file
- If username and  passsword is valid then send response as below
    {
        status: true,
        message: "User Is valid"
    }
- If username is invalid then send response as below
    {
        status: false,
        message: "User Name is invalid"
    }
- If passsword is invalid then send response as below
    {
        status: false,
        message: "Password is invalid"
    }
*/
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  const dataPath = path.join(__dirname, '../user.json');
  const userData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

  if (username !== userData.username) {
    return res.json({
      status: false,
      message: "User Name is invalid"
    });
  }

  if (password !== userData.password) {
    return res.json({
      status: false,
      message: "Password is invalid"
    });
  }

  return res.json({
    status: true,
    message: "User Is valid"
  });
});

/*
- Modify /logout route to accept username as parameter and display message
    in HTML format like <b>${username} successfully logout.<b>
*/
router.get('/logout/:username?', (req, res) => {
  const username = req.params.username || req.query.username;

  if (!username) {
    return res.send('<b>Username is required to logout.<b>');
  }

  res.send(`<b>${username} successfully logged out.<b>`);
});

module.exports = router;
