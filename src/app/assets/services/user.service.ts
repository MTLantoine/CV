import * as models from "../models";

export class UserService {
  user = new models.User(
    "Antoine",
    "Mortelier",
    new Date(1997, 10, 26), // Month : [0 - 11]
    new models.Picture("./assets/pic/profile.png", "profile picture"),
    new models.Picture("./assets/pic/sunglasses.png", "easter egg"),
  );
}
