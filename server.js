// if (process.env.NODE_ENV !== "production") {
// 	require("dotenv").config();
// }


// const client_id = process.env.CLIENT_ID;
// const client_secret = process.env.CLIENT_SECRET;

// const { client_auth, authed_header } = require("./utils/client-auth");
// const randString = require("./utils/random");

// const axios = require("axios");
// const qs = require("qs");
// const cookieParser = require("cookie-parser");
// const cors = require("cors");
// var request = require("request");
// const express = require("express");
// const http = require("http");

// const PORT = process.env.PORT || 4000;
// const app = express();
// const server = http.createServer(app);

// var corsOptions = {
// 	origin: [process.env.FRONT_URI, process.env.REXP],
// 	credentials: true,
// };

// // app.use(function (req, res, next) {
// // 	res.header("Access-Control-Allow-Origin", req.headers.origin);
// // 	res.header(
// // 		"Access-Control-Allow-Headers",
// // 		"Origin, X-Requested-With, Content-Type, Accept"
// // 	);
// // 	next();
// // });

// app.use(cors(corsOptions));
// app.use(cookieParser());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// const redirect_uri = process.env.RE_URI;
// const front_end_uri = process.env.FRONT_URI;

// const stateKey = "spotify_auth_state";
// const refreshKey = "refresh_token";

// // const cookieOption = {
// // 	// Comment out the following 2 lines while in development for the authoriazation flow to work properly
// // 	// sameSite:'None',
// // 	// secure: true
// // };

// const cookieOption = {
// 	httpOnly: true,
// 	sameSite: "lax",
// 	secure: false,
// };

// const scope =
// 	"user-read-private user-read-playback-state streaming user-modify-playback-state playlist-modify-public user-library-modify user-top-read user-read-currently-playing playlist-read-private user-follow-read user-read-recently-played playlist-modify-private user-follow-modify user-library-read user-read-email";

// //endpoint to send a full spotify endpoint to request data
// app.post("/", (req, res) => {
// 	const endpoint = req.body.endpoint;
// 	client_auth(client_id, client_secret)
// 		.then((token) => {
// 			axios
// 				.get(endpoint, authed_header(token))
// 				.then((response) => {
// 					res.status(200).send(response.data);
// 				})
// 				.catch((error) => {
// 					console.log(error);
// 					res.send(error);
// 				});
// 		})
// 		.catch((error) => res.send(error));
// });

// //aux endpoint to make and store a cookie value as the state and redirect to the spotify authorization page
// app.get("/login", function (req, res) {
// 	//respond with randomly generated cookie value for the state key - used to prevent XSRF
// 	const state = randString(16);
// 	res.cookie(stateKey, state);

// 	//redirect to the spotify authentification page with the required parameters
// 	res.redirect(
// 		"https://accounts.spotify.com/authorize?" +
// 			qs.stringify({
// 				response_type: "code",
// 				client_id: client_id,
// 				scope: scope,
// 				redirect_uri: redirect_uri,
// 				state: state,
// 				show_dialog: true,
// 			})
// 	);
// });

// app.get("/callback", function (req, res) {
// 	const code = req.query.code || null;
// 	const state = req.query.state || null;
// 	const storedState = req.cookies ? req.cookies[stateKey] : null;

// 	//cross checking the callback state and the stored state
// 	if (state === null || state !== storedState) {
// 		res.redirect(
// 			front_end_uri +
// 				qs.stringify({
// 					error: "state_mismatch",
// 				})
// 		);
// 	} else {
// 		//statekey is not needed anymore since it is to be newly generated every request
// 		res.clearCookie(stateKey);

// 		const authOptions = {
// 			url: "https://accounts.spotify.com/api/token",
// 			form: {
// 				code: code,
// 				redirect_uri: redirect_uri,
// 				grant_type: "authorization_code",
// 			},
// 			headers: {
// 				Authorization:
// 					"Basic " +
// 					Buffer.from(client_id + ":" + client_secret).toString("base64"),
// 			},
// 			json: true,
// 		};

// 		//make the request to get token

// 		request.post(authOptions, function (error, response, body) {
// 			if (!error && response.statusCode === 200) {
// 				var access_token = body.access_token,
// 					refresh_token = body.refresh_token;

// 				res.cookie(refreshKey, refresh_token, cookieOption);

// 				// Redirecting to front end with access and refresh token as hash params
// 				res.redirect(
// 					front_end_uri + "/#" + qs.stringify({ access_token }) // removed refresh_token
// 				);
// 			} else {
// 				res.redirect(
// 					front_end_uri +
// 						"/#" +
// 						qs.stringify({
// 							error: "invalid_token",
// 						})
// 				);
// 				console.log(error);
// 			}
// 		});
// 	}
// });

// app.get("/refresh_token", (req, res) => {
// 	const refresh_token = req.cookies.refresh_token;

// 	var authOptions = {
// 		url: "https://accounts.spotify.com/api/token",
// 		headers: {
// 			Authorization:
// 				"Basic " +
// 				Buffer.from(client_id + ":" + client_secret).toString("base64"),
// 		},
// 		form: {
// 			grant_type: "refresh_token",
// 			refresh_token: refresh_token,
// 		},
// 		json: true,
// 	};

// 	request.post(authOptions, function (error, response, body) {
// 		if (!error && response.statusCode === 200) {
// 			var { access_token, refresh_token } = body;
// 			//in case a new refresh token is sent back
// 			if (refresh_token) {
// 				res.cookie(refreshKey, refresh_token, cookieOption);
// 			}
// 			res.send({ access_token });
// 		} else {
// 			res.status(400).send(body.error);
// 		}
// 	});
// });

// app.get("/logout", (req, res) => {
// 	res.clearCookie(refreshKey, cookieOption);
// 	res.status(200).send("logged out");
// });

// server.listen(PORT, () => console.log(`Listening on port ${PORT}`));





if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const express = require("express");
const http = require("http");
const axios = require("axios");
const qs = require("qs");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const request = require("request");

const { client_auth, authed_header } = require("./utils/client-auth");
const randString = require("./utils/random");

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 4000;

// Environment variables (set these on Render dashboard)
const client_id = process.env.CLIENT_ID;
const client_secret = process.env.CLIENT_SECRET;
const redirect_uri = process.env.RE_URI; // backend callback URL
const front_end_uri = process.env.FRONT_URI; // frontend URL

// Cookie and state keys
const stateKey = "spotify_auth_state";
const refreshKey = "refresh_token";

// CORS config
const corsOptions = {
  origin: [front_end_uri],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookies for production
const cookieOption = {
  httpOnly: true,
  sameSite: "none", // needed for cross-site cookies
  secure: true, // requires HTTPS
};

// Spotify scopes
const scope =
  "user-read-private user-read-playback-state streaming user-modify-playback-state playlist-modify-public user-library-modify user-top-read user-read-currently-playing playlist-read-private user-follow-read user-read-recently-played playlist-modify-private user-follow-modify user-library-read user-read-email";

/* ---------- ENDPOINTS ---------- */

// General API proxy
app.post("/", (req, res) => {
  const endpoint = req.body.endpoint;
  client_auth(client_id, client_secret)
    .then((token) => {
      axios
        .get(endpoint, authed_header(token))
        .then((response) => res.status(200).send(response.data))
        .catch((error) => {
          console.error(error);
          res.status(500).send(error);
        });
    })
    .catch((error) => res.status(500).send(error));
});

// Login endpoint
app.get("/login", (req, res) => {
  const state = randString(16);
  res.cookie(stateKey, state, cookieOption);

  const query = qs.stringify({
    response_type: "code",
    client_id: client_id,
    scope: scope,
    redirect_uri: redirect_uri,
    state: state,
    show_dialog: true,
  });

  res.redirect(`https://accounts.spotify.com/authorize?${query}`);
});

// Spotify callback
app.get("/callback", (req, res) => {
  const code = req.query.code || null;
  const state = req.query.state || null;
  const storedState = req.cookies ? req.cookies[stateKey] : null;

  if (state === null || state !== storedState) {
    const query = qs.stringify({ error: "state_mismatch" });
    return res.redirect(`${front_end_uri}/#${query}`);
  }

  res.clearCookie(stateKey);

  const authOptions = {
    url: "https://accounts.spotify.com/api/token",
    form: {
      code: code,
      redirect_uri: redirect_uri,
      grant_type: "authorization_code",
    },
    headers: {
      Authorization:
        "Basic " + Buffer.from(client_id + ":" + client_secret).toString("base64"),
    },
    json: true,
  };

  request.post(authOptions, (error, response, body) => {
    if (!error && response.statusCode === 200) {
      const { access_token, refresh_token } = body;
      res.cookie(refreshKey, refresh_token, cookieOption);

      // Redirect with access_token only
      const query = qs.stringify({ access_token });
      res.redirect(`${front_end_uri}/#${query}`);
    } else {
      console.error(error || body);
      const query = qs.stringify({ error: "invalid_token" });
      res.redirect(`${front_end_uri}/#${query}`);
    }
  });
});

// Refresh token endpoint
app.get("/refresh_token", (req, res) => {
  const refresh_token = req.cookies.refresh_token;
  if (!refresh_token) return res.status(400).send("No refresh token found");

  const authOptions = {
    url: "https://accounts.spotify.com/api/token",
    headers: {
      Authorization:
        "Basic " + Buffer.from(client_id + ":" + client_secret).toString("base64"),
    },
    form: {
      grant_type: "refresh_token",
      refresh_token: refresh_token,
    },
    json: true,
  };

  request.post(authOptions, (error, response, body) => {
    if (!error && response.statusCode === 200) {
      const { access_token, refresh_token: newRefreshToken } = body;
      if (newRefreshToken) res.cookie(refreshKey, newRefreshToken, cookieOption);
      res.send({ access_token });
    } else {
      console.error(error || body);
      res.status(400).send(body.error);
    }
  });
});

// Logout endpoint
app.get("/logout", (req, res) => {
  res.clearCookie(refreshKey, cookieOption);
  res.status(200).send("Logged out");
});

/* ---------- START SERVER ---------- */
server.listen(PORT, () => console.log(`Listening on port ${PORT}`));








