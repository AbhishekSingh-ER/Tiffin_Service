// ── Icons ──
import add_icon_green from "./add_icon_green.png";
import add_icon_white from "./add_icon_white.png";
import bag_icon from "./bag_icon.png";
import basket_icon from "./basket_icon.png";
import cross_icon from "./cross_icon.png";
import facebook_icon from "./facebook_icon.png";
import linkedin_icon from "./linkedin_icon.png";
import logout_icon from "./logout_icon.png";
import parcel_icon from "./parcel_icon.png";
import play_store from "./play_store.png";
import app_store from "./app_store.png";
import profile_icon from "./profile_icon.png";
import rating_starts from "./rating_starts.png";
import remove_icon_red from "./remove_icon_red.png";
import search_icon from "./search_icon.png";
import selector_icon from "./selector_icon.png";
import twitter_icon from "./twitter_icon.png";

// ── Branding ──
import Logo from "./Logo.png";
import hero_bg from "./hero_bg.png";

// ── Veg Dishes ──
import Aloo_Gobi from "./Aloo_Gobi.png";
import Aloo_Matar from "./Aloo_Matar.png";
import Baingan_Bharta from "./Baingan_Bharta.png";
import Bhindi_Masala from "./Bhindi_Masala.png";
import Chole_Masala from "./Chole_Masala.png";
import Dal_Fry from "./Dal_Fry.png";
import Dal_Tadka from "./Dal_Tadka.png";
import Dum_Aloo from "./Dum_Aloo.png";
import Green_Chataney from "./Green_Chataney.png";
import Kadai_Pakora from "./Kadai_Pakora.png";
import Kadai_Paneer from "./Kadai_Paneer.png";
import Khichdi from "./Khichdi.png";
import Matar_Paneer from "./Matar_Paneer.png";
import Mix_Veg from "./Mix_Veg.png";
import Palak_Paneer from "./Palak_Paneer.png";
import Paneer_Bhurji from "./Paneer_Bhurji.png";
import Paneer_Butter_Masala from "./Paneer_Butter_Masala.png";
import Papad from "./Papad.png";
import Peas_Pulao from "./Peas_Pulao.png";
import Pickle from "./Pickle.png";
import Raita from "./Raita.png";
import Rajma from "./Rajma.png";
import Salad from "./Salad.png";
import Shahi_Paneer from "./Shahi_Paneer.png";
import Soyabean_Curry from "./Soyabean_Curry.png";
import Veg_Pulao from "./Veg_Pulao.png";

// ── Non-Veg Dishes ──
import Butter_Chicken from "./Butter_Chicken.png";
import Chicken_Curry from "./Chicken_Curry.png";
import Chicken_Do_Pyaza from "./Chicken_Do_Pyaza.png";
import Chicken_Masala from "./Chicken_Masala.png";
import Kadai_Chicken from "./Kadai_Chicken.png";

// ── Meal Combos (Thali Images) ──
import Rice_EggCurry_Salad from "./Rice+EggCurry+Salad.png";
import Roti_JeeraRice_KadaiChicken_Raita from "./Roti+JeeraRice+KadaiChicken+Raita.png";
import Roti_JeeraRice_KadaiPaneer_Raita from "./Roti+JeeraRice+KadaiPaneer+Raita.png";
import Roti_Rice_ChickenCurry_Salad from "./Roti+Rice+ChickenCurry+Salad.png";
import Roti_Rice_CholeMasala_Salad from "./Roti+Rice+CholeMasala+Salad.png";
import Roti_rice_dal_alooGobi_salad from "./Roti+rice+dal+alooGobi+salad.png";
import Roti_Rice_MuttonCurry_OnionSalad from "./Roti+Rice+MuttonCurry+OnionSalad.png";
import Paratha_MatarPaneer_Raita from "./Paratha+MatarPaneer+Raita.png";

// ── Exports ──
export const assets = {
  // Icons
  add_icon_green,
  add_icon_white,
  bag_icon,
  basket_icon,
  cross_icon,
  facebook_icon,
  linkedin_icon,
  logout_icon,
  parcel_icon,
  play_store,
  app_store,
  profile_icon,
  rating_starts,
  remove_icon_red,
  search_icon,
  selector_icon,
  twitter_icon,

  // Branding
  Logo,
  hero_bg,

  // Veg Dishes
  Aloo_Gobi,
  Aloo_Matar,
  Baingan_Bharta,
  Bhindi_Masala,
  Chole_Masala,
  Dal_Fry,
  Dal_Tadka,
  Dum_Aloo,
  Green_Chataney,
  Kadai_Pakora,
  Kadai_Paneer,
  Khichdi,
  Matar_Paneer,
  Mix_Veg,
  Palak_Paneer,
  Paneer_Bhurji,
  Paneer_Butter_Masala,
  Papad,
  Peas_Pulao,
  Pickle,
  Raita,
  Rajma,
  Salad,
  Shahi_Paneer,
  Soyabean_Curry,
  Veg_Pulao,

  // Non-Veg Dishes
  Butter_Chicken,
  Chicken_Curry,
  Chicken_Do_Pyaza,
  Chicken_Masala,
  Kadai_Chicken,

  // Meal Combos
  Rice_EggCurry_Salad,
  Roti_JeeraRice_KadaiChicken_Raita,
  Roti_JeeraRice_KadaiPaneer_Raita,
  Roti_Rice_ChickenCurry_Salad,
  Roti_Rice_CholeMasala_Salad,
  Roti_rice_dal_alooGobi_salad,
  Roti_Rice_MuttonCurry_OnionSalad,
  Paratha_MatarPaneer_Raita,
};

// ── Meal Plans Data ──
export const meal_plans_data = [
  {
    _id: "1",
    name: "Classic Veg Thali",
    description: "Roti, rice, dal, aloo gobi & salad",
    price: 120,
    image: Roti_rice_dal_alooGobi_salad,
    category: "Veg",
    tag: "VEG",
  },
  {
    _id: "2",
    name: "Kadai Paneer Thali",
    description: "Roti, jeera rice, kadai paneer & raita",
    price: 140,
    image: Roti_JeeraRice_KadaiPaneer_Raita,
    category: "Veg",
    tag: "VEG",
  },
  {
    _id: "3",
    name: "Chole Masala Thali",
    description: "Roti, rice, chole masala & salad",
    price: 130,
    image: Roti_Rice_CholeMasala_Salad,
    category: "Veg",
    tag: "VEG",
  },
  {
    _id: "4",
    name: "Paratha Special",
    description: "Paratha, matar paneer & raita",
    price: 135,
    image: Paratha_MatarPaneer_Raita,
    category: "Veg",
    tag: "VEG",
  },
  {
    _id: "5",
    name: "Chicken Thali",
    description: "Roti, rice, chicken curry & salad",
    price: 150,
    image: Roti_Rice_ChickenCurry_Salad,
    category: "Non-Veg",
    tag: "NON-VEG",
  },
  {
    _id: "6",
    name: "Kadai Chicken Thali",
    description: "Roti, jeera rice, kadai chicken & raita",
    price: 160,
    image: Roti_JeeraRice_KadaiChicken_Raita,
    category: "Non-Veg",
    tag: "NON-VEG",
  },
  {
    _id: "7",
    name: "Egg Curry Thali",
    description: "Rice, egg curry & salad",
    price: 130,
    image: Rice_EggCurry_Salad,
    category: "Non-Veg",
    tag: "NON-VEG",
  },
  {
    _id: "8",
    name: "Mutton Thali",
    description: "Roti, rice, mutton curry & onion salad",
    price: 180,
    image: Roti_Rice_MuttonCurry_OnionSalad,
    category: "Non-Veg",
    tag: "NON-VEG",
  },
];