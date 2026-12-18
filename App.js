import React, { useState, useEffect, useCallback } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  StyleSheet,
  Image,
  Linking,
  Platform,
} from "react-native";
import { MaterialCommunityIcons, Feather } from "@expo/vector-icons";

const C = {
  bg: "#F4F1EA", card: "#FBF9F5", cream: "#EAE3D5", pMain: "#7E9B70",
  forest: "#465B43", ink: "#243326", muted: "#586B5B", border: "#C8D4C0",
  peachSoft: "#F7EDE0", peachCard: "#FFFBF5", peachBorder: "#E6D5BE",
  dSoft: "#F6E4E1", dInk: "#9E3B2B", white: "#FFFFFF"
};

const HOME_BG = "#F2DEC0";
const HOME_LINE = "#D9BE96";

const LANGS = ["UK", "RU", "EN", "ES", "DE", "FR"];
const LANG_NAMES = {
  UK: "Українська",
  RU: "Русский",
  EN: "English",
  ES: "Español",
  DE: "Deutsch",
  FR: "Français"
};
const SECS = ["breakfast", "lunch", "dinner", "snack"];
const CATS = ["first", "second", "salads", "sauces", "bakery", "desserts", "drinks", "kids"];
const KEY = "lovely_cookbook_emoji_v19";
const API_L = { UK: "uk", RU: "ru", EN: "en", ES: "es", DE: "de", FR: "fr" };
const STOP_WORDS = new Set([
  "для", "з", "із", "зі", "та", "і", "й", "на", "в", "у", "до", "по", "від", "при",
  "с", "со", "из", "и", "к", "о", "об", "от", "за", "with", "for", "and", "the", "of"
]);

const HERO_SOURCE = {
  uri: "https://i.postimg.cc/zX1Mjk1F/file-0000000028dc8210b0ac689a5e7a7042.png",
};

const SEC_ICON = {
  breakfast: "coffee",
  lunch: "pot-steam-outline",
  dinner: "silverware-fork-knife",
  snack: "food-apple-outline"
};

const CAT_ICON = {
  first: "pot-outline",
  second: "food-steak",
  salads: "leaf",
  sauces: "bowl-mix-outline",
  bakery: "cupcake",
  desserts: "cake-variant-outline",
  drinks: "cup-outline",
  kids: "emoticon-happy-outline"
};

function TileGlyph({ name, size = 22 }) {
  if (name === "breakfast") {
    return (
      <View style={st.glyphRow}>
        <Feather name="coffee" size={18} color={C.forest} />
        <MaterialCommunityIcons name="croissant" size={15} color={C.forest} style={st.glyphOverlap} />
      </View>
    );
  }
  const iconName = SEC_ICON[name] || CAT_ICON[name] || "silverware-fork-knife";
  return <MaterialCommunityIcons name={iconName} size={size} color={C.forest} />;
}

const T = {
  UK: {
    h: "Головна", allRec: "Рецепти", r: "Улюблені", s: "Пошук", c: "Кошик", l: "Посилання",
    langPickTitle: "Оберіть мову",
    helper: "Помічник", helperTitle: "Кухонний помічник",
    helperHint: "Введіть своє значення — розрахунок приблизний і залежить від інгредієнтів та рецепта.",
    enterNum: "Введіть число",
    mFreshToDry: "Живі дріжджі (г) → Сухі дріжджі (г)",
    mDryToFresh: "Сухі дріжджі (г) → Живі дріжджі (г)",
    mFlourCup: "Борошно: склянки (250 мл) → Грамами (г)",
    mSugarTbsp: "Цукор: ст. ложки → Грамами (г)",
    mOilTbsp: "Олія / вода: ст. ложки → Мілілітри (мл)",
    resFreshToDry: (v) => `≈ ${(v / 3).toFixed(1).replace(/\.0$/, "")} г сухих дріжджів (орієнтир 3:1)`,
    resDryToFresh: (v) => `≈ ${Math.round(v * 3)} г живих дріжджів (орієнтир 1:3)`,
    resFlourCup: (v) => `≈ ${Math.round(v * 155)} г борошна (прибл. 155 г у склянці 250 мл)`,
    resSugarTbsp: (v) => `≈ ${Math.round(v * 20)} г цукру (прибл. 20 г у ст. ложці)`,
    resOilTbsp: (v) => `≈ ${Math.round(v * 15)} мл (прибл. 15 мл у ст. ложці)`,
    favs: "Улюблені", toFav: "В улюблені", inFav: "В улюблених",
    moveToRec: "Перенести в рецепти", savedRec: "Рецепт збережено", needTitle: "Введіть назву",
    editRecipe: "Редагувати", noTags: "Без категорії",
    pickPhoto: "Фото з пристрою", clearPhoto: "Прибрати фото", photoSaved: "Фото стиснуто й додано",
    photoFail: "Не вдалося обробити фото",
    confirmDelTitle: "Підтвердити видалення",
    confirmDelAsk: (name) => name ? `Видалити «${name}»? Дію не можна скасувати.` : "Видалити цей запис? Дію не можна скасувати.",
    secT: "ЧАС ДНЯ", catT: "КАТЕГОРІЇ", emptyHint: "Додайте перший рецепт або збережіть посилання.",
    goR: "До улюблених рецептів", addR: "Рецепт", addL: "Посилання", save: "Зберегти",
    cancel: "Скасувати", close: "Закрити", del: "Видалити", open: "Відкрити",
    translateNow: "Перекласти зараз", translating: "Перекладаємо...", trDone: "Переклад оновлено", trFail: "Сервіс перекладу недоступний",
    matchTitle: "в назві", matchIngs: "в інгредієнтах", matchDesc: "в описі",
    searchAllFields: "Усюди", searchTitleOnly: "Лише назви",
    expand: "Розгорнути опис", collapse: "Згорнути опис",
    toCart: "Додати у кошик", clr: "Очистити", clrBought: "Очистити куплене",
    addCartItem: "Додати", phCartItem: "Своя покупка (напр. хліб або +2 кг борошна)",
    boughtLabel: "Куплено", empty: "Поки що порожньо", added: "Додано до кошика",
    noIngs: "У рецепті немає продуктів",
    ver: "Рецепти спільноти", verShort: "Спільнота", verMark: "Перевірено автором",
    verSub: "Спільна добірка для старту — позначка означає, що страву вже готував автор.",
    phTitle: "Назва", phMedia: "Фото або YouTube URL", phSource: "Посилання на відео або сторінку (необов'язково)",
    phUrl: "Посилання (URL)", phNote: "Нотатка або опис", phIngs: "Продукти (1 на рядок)", phSteps: "Опис або кроки",
    secs: { breakfast: "Сніданок", lunch: "Обід", dinner: "Вечеря", snack: "Перекус" },
    cats: { first: "Перші страви", second: "Другі страви", salads: "Салати", sauces: "Соуси", bakery: "Випічка", desserts: "Десерти", drinks: "Напої", kids: "Дитяче меню" }
  },
  RU: {
    h: "Главная", allRec: "Рецепты", r: "Избранное", s: "Поиск", c: "Корзина", l: "Ссылки",
    langPickTitle: "Выберите язык",
    helper: "Помощник", helperTitle: "Кухонный помощник",
    helperHint: "Введите значение — расчёт примерный и зависит от ингредиентов и рецепта.",
    enterNum: "Введите число",
    mFreshToDry: "Живые дрожжи (г) → Сухие дрожжи (г)",
    mDryToFresh: "Сухие дрожжи (г) → Живые дрожжи (г)",
    mFlourCup: "Мука: стаканы (250 мл) → Граммы (г)",
    mSugarTbsp: "Сахар: ст. ложки → Граммы (г)",
    mOilTbsp: "Масло / вода: ст. ложки → Миллилитры (мл)",
    resFreshToDry: (v) => `≈ ${(v / 3).toFixed(1).replace(/\.0$/, "")} г сухих дрожжей (ориентир 3:1)`,
    resDryToFresh: (v) => `≈ ${Math.round(v * 3)} г живых дрожжей (ориентир 1:3)`,
    resFlourCup: (v) => `≈ ${Math.round(v * 155)} г муки (прибл. 155 г в стакане 250 мл)`,
    resSugarTbsp: (v) => `≈ ${Math.round(v * 20)} г сахара (прибл. 20 г в ст. ложке)`,
    resOilTbsp: (v) => `≈ ${Math.round(v * 15)} мл (прибл. 15 мл в ст. ложке)`,
    favs: "Избранное", toFav: "В избранное", inFav: "В избранном",
    moveToRec: "Перенести в рецепты", savedRec: "Рецепт сохранён", needTitle: "Введите название",
    editRecipe: "Редактировать", noTags: "Без категории",
    pickPhoto: "Фото с устройства", clearPhoto: "Убрать фото", photoSaved: "Фото сжато и добавлено",
    photoFail: "Не удалось обработать фото",
    confirmDelTitle: "Подтвердить удаление",
    confirmDelAsk: (name) => name ? `Удалить «${name}»? Действие нельзя отменить.` : "Удалить эту запись? Действие нельзя отменить.",
    secT: "ВРЕМЯ ДНЯ", catT: "КАТЕГОРИИ", emptyHint: "Добавьте первый рецепт или сохраните ссылку.",
    goR: "К избранным рецептам", addR: "Рецепт", addL: "Ссылка", save: "Сохранить",
    cancel: "Отмена", close: "Закрыть", del: "Удалить", open: "Открыть",
    translateNow: "Перевести сейчас", translating: "Переводим...", trDone: "Перевод обновлён", trFail: "Сервис перевода недоступен",
    matchTitle: "в названии", matchIngs: "в ингредиентах", matchDesc: "в описании",
    searchAllFields: "Везде", searchTitleOnly: "Только названия",
    expand: "Развернуть описание", collapse: "Свернуть описание",
    toCart: "Добавить в корзину", clr: "Очистить", clrBought: "Очистить купленное",
    addCartItem: "Добавить", phCartItem: "Своя покупка (напр. хлеб или +2 кг муки)",
    boughtLabel: "Куплено", empty: "Пока пусто", added: "Добавлено в корзину",
    noIngs: "В рецепте нет продуктов",
    ver: "Рецепты сообщества", verShort: "Сообщество", verMark: "Проверено автором",
    verSub: "Общая подборка для старта — отметка означает, что блюдо уже готовил автор.",
    phTitle: "Название", phMedia: "Фото или YouTube URL", phSource: "Ссылка на видео или страницу (необязательно)",
    phUrl: "Ссылка (URL)", phNote: "Заметка или описание", phIngs: "Продукты (1 на строку)", phSteps: "Описание или шаги",
    secs: { breakfast: "Завтрак", lunch: "Обед", dinner: "Ужин", snack: "Перекус" },
    cats: { first: "Первые блюда", second: "Вторые блюда", salads: "Салаты", sauces: "Соусы", bakery: "Выпечка", desserts: "Десерты", drinks: "Напитки", kids: "Детское меню" }
  },
  EN: {
    h: "Home", allRec: "Recipes", r: "Favorites", s: "Search", c: "Cart", l: "Links",
    langPickTitle: "Choose language",
    helper: "Helper", helperTitle: "Kitchen helper",
    helperHint: "Enter a number — estimates are approximate and depend on ingredients and your recipe.",
    enterNum: "Enter a number",
    mFreshToDry: "Fresh yeast (g) → Dry yeast (g)",
    mDryToFresh: "Dry yeast (g) → Fresh yeast (g)",
    mFlourCup: "Flour: cups (250 ml) → Grams (g)",
    mSugarTbsp: "Sugar: tbsp → Grams (g)",
    mOilTbsp: "Oil / water: tbsp → Milliliters (ml)",
    resFreshToDry: (v) => `≈ ${(v / 3).toFixed(1).replace(/\.0$/, "")} g dry yeast (~3:1 guide)`,
    resDryToFresh: (v) => `≈ ${Math.round(v * 3)} g fresh yeast (~1:3 guide)`,
    resFlourCup: (v) => `≈ ${Math.round(v * 155)} g flour (~155 g per 250 ml cup)`,
    resSugarTbsp: (v) => `≈ ${Math.round(v * 20)} g sugar (~20 g per tbsp)`,
    resOilTbsp: (v) => `≈ ${Math.round(v * 15)} ml (~15 ml per tbsp)`,
    favs: "Favorites", toFav: "Favorite", inFav: "Favorited",
    moveToRec: "Move to recipes", savedRec: "Recipe saved", needTitle: "Enter a title",
    editRecipe: "Edit", noTags: "Uncategorized",
    pickPhoto: "Photo from device", clearPhoto: "Remove photo", photoSaved: "Photo compressed & added",
    photoFail: "Could not process photo",
    confirmDelTitle: "Confirm deletion",
    confirmDelAsk: (name) => name ? `Delete "${name}"? This cannot be undone.` : "Delete this item? This cannot be undone.",
    secT: "MEAL TIME", catT: "CATEGORIES", emptyHint: "Add your first recipe or save a link.",
    goR: "Go to favorite recipes", addR: "Recipe", addL: "Link", save: "Save",
    cancel: "Cancel", close: "Close", del: "Delete", open: "Open",
    translateNow: "Translate now", translating: "Translating...", trDone: "Translation updated", trFail: "Translation service unavailable",
    matchTitle: "in title", matchIngs: "in ingredients", matchDesc: "in description",
    searchAllFields: "All", searchTitleOnly: "Titles only",
    expand: "Expand details", collapse: "Collapse details",
    toCart: "Add to Cart", clr: "Clear", clrBought: "Clear bought",
    addCartItem: "Add", phCartItem: "Custom item (e.g. bread or +2 kg flour)",
    boughtLabel: "Bought", empty: "Nothing here yet", added: "Added to cart",
    noIngs: "No ingredients in recipe",
    ver: "Community recipes", verShort: "Community", verMark: "Author-verified",
    verSub: "Shared starter library — marked when already cooked by the author.",
    phTitle: "Title", phMedia: "Photo or YouTube URL", phSource: "Video or source URL (optional)",
    phUrl: "Link (URL)", phNote: "Note or description", phIngs: "Ingredients (1 per line)", phSteps: "Description or steps",
    secs: { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snack: "Snack" },
    cats: { first: "First courses", second: "Main courses", salads: "Salads", sauces: "Sauces", bakery: "Baked goods", desserts: "Desserts", drinks: "Drinks", kids: "Kids menu" }
  },
  ES: {
    h: "Inicio", allRec: "Recetas", r: "Favoritos", s: "Buscar", c: "Carrito", l: "Enlaces",
    langPickTitle: "Elige idioma",
    helper: "Ayuda", helperTitle: "Asistente de cocina",
    helperHint: "Escribe un número: los cálculos son aproximados y dependen de la receta.",
    enterNum: "Escribe un número",
    mFreshToDry: "Levadura fresca (g) → Levadura seca (g)",
    mDryToFresh: "Levadura seca (g) → Levadura fresca (g)",
    mFlourCup: "Harina: tazas (250 ml) → Gramos (g)",
    mSugarTbsp: "Azúcar: cdas → Gramos (g)",
    mOilTbsp: "Aceite / agua: cdas → Mililitros (ml)",
    resFreshToDry: (v) => `≈ ${(v / 3).toFixed(1).replace(/\.0$/, "")} g levadura seca (guía ~3:1)`,
    resDryToFresh: (v) => `≈ ${Math.round(v * 3)} g levadura fresca (guía ~1:3)`,
    resFlourCup: (v) => `≈ ${Math.round(v * 155)} g harina (~155 g por taza 250 ml)`,
    resSugarTbsp: (v) => `≈ ${Math.round(v * 20)} g azúcar (~20 g por cda)`,
    resOilTbsp: (v) => `≈ ${Math.round(v * 15)} ml (~15 ml por cda)`,
    favs: "Favoritos", toFav: "Favorito", inFav: "En favoritos",
    moveToRec: "Pasar a recetas", savedRec: "Receta guardada", needTitle: "Escribe un título",
    editRecipe: "Editar", noTags: "Sin categoría",
    pickPhoto: "Foto del dispositivo", clearPhoto: "Quitar foto", photoSaved: "Foto comprimida y añadida",
    photoFail: "No se pudo procesar la foto",
    confirmDelTitle: "Confirmar eliminación",
    confirmDelAsk: (name) => name ? `¿Eliminar «${name}»? Esta acción no se puede deshacer.` : "¿Eliminar este elemento? Esta acción no se puede deshacer.",
    secT: "MOMENTO", catT: "CATEGORÍAS", emptyHint: "Añade tu primera receta o guarda un enlace.",
    goR: "Ir a recetas favoritas", addR: "Receta", addL: "Enlace", save: "Guardar",
    cancel: "Cancelar", close: "Cerrar", del: "Eliminar", open: "Abrir",
    translateNow: "Traducir ahora", translating: "Traduciendo...", trDone: "Traducción actualizada", trFail: "Servicio de traducción no disponible",
    matchTitle: "en título", matchIngs: "en ingredientes", matchDesc: "en descripción",
    searchAllFields: "Todo", searchTitleOnly: "Solo títulos",
    expand: "Ver descripción", collapse: "Ocultar descripción",
    toCart: "Añadir al carrito", clr: "Vaciar", clrBought: "Borrar comprados",
    addCartItem: "Añadir", phCartItem: "Extra (ej. pan o +2 kg harina)",
    boughtLabel: "Comprado", empty: "Vacío por ahora", added: "Añadido al carrito",
    noIngs: "La receta no tiene ingredientes",
    ver: "Recetas de la comunidad", verShort: "Comunidad", verMark: "Probado por el autor",
    verSub: "Selección compartida para empezar — la marca indica que ya lo cocinó el autor.",
    phTitle: "Título", phMedia: "Foto o YouTube URL", phSource: "URL de video o fuente (opcional)",
    phUrl: "Enlace (URL)", phNote: "Nota o descripción", phIngs: "Ingredientes (1 por línea)", phSteps: "Descripción o pasos",
    secs: { breakfast: "Desayuno", lunch: "Comida", dinner: "Cena", snack: "Merienda" },
    cats: { first: "Primeros platos", second: "Segundos platos", salads: "Ensaladas", sauces: "Salsas", bakery: "Panadería", desserts: "Postres", drinks: "Bebidas", kids: "Menú infantil" }
  },
  DE: {
    h: "Start", allRec: "Rezepte", r: "Favoriten", s: "Suche", c: "Warenkorb", l: "Links",
    langPickTitle: "Sprache wählen",
    helper: "Helfer", helperTitle: "Küchenhelfer",
    helperHint: "Zahl eingeben — Schätzwerte sind Richtwerte und hängen vom Rezept ab.",
    enterNum: "Zahl eingeben",
    mFreshToDry: "Frischhefe (g) → Trockenhefe (g)",
    mDryToFresh: "Trockenhefe (g) → Frischhefe (g)",
    mFlourCup: "Mehl: Tassen (250 ml) → Gramm (g)",
    mSugarTbsp: "Zucker: EL → Gramm (g)",
    mOilTbsp: "Öl / Wasser: EL → Milliliter (ml)",
    resFreshToDry: (v) => `≈ ${(v / 3).toFixed(1).replace(/\.0$/, "")} g Trockenhefe (~3:1 Richtwert)`,
    resDryToFresh: (v) => `≈ ${Math.round(v * 3)} g Frischhefe (~1:3 Richtwert)`,
    resFlourCup: (v) => `≈ ${Math.round(v * 155)} g Mehl (~155 g pro 250 ml Tasse)`,
    resSugarTbsp: (v) => `≈ ${Math.round(v * 20)} g Zucker (~20 g pro EL)`,
    resOilTbsp: (v) => `≈ ${Math.round(v * 15)} ml (~15 ml pro EL)`,
    favs: "Favoriten", toFav: "Favorit", inFav: "In Favoriten",
    moveToRec: "In Rezepte übernehmen", savedRec: "Rezept gespeichert", needTitle: "Titel eingeben",
    editRecipe: "Bearbeiten", noTags: "Ohne Kategorie",
    pickPhoto: "Foto vom Gerät", clearPhoto: "Foto entfernen", photoSaved: "Foto komprimiert & hinzugefügt",
    photoFail: "Foto konnte nicht verarbeitet werden",
    confirmDelTitle: "Löschen bestätigen",
    confirmDelAsk: (name) => name ? `„${name}“ löschen? Dies kann nicht rückgängig gemacht werden.` : "Diesen Eintrag löschen? Dies kann nicht rückgängig gemacht werden.",
    secT: "TAGESZEIT", catT: "KATEGORIEN", emptyHint: "Füge dein erstes Rezept hinzu oder speichere einen Link.",
    goR: "Zu Lieblingsrezepten", addR: "Rezept", addL: "Link", save: "Speichern",
    cancel: "Abbrechen", close: "Schließen", del: "Löschen", open: "Öffnen",
    translateNow: "Jetzt übersetzen", translating: "Übersetze...", trDone: "Übersetzung aktualisiert", trFail: "Übersetzungsdienst nicht verfügbar",
    matchTitle: "im Titel", matchIngs: "in Zutaten", matchDesc: "in Beschreibung",
    searchAllFields: "Alle", searchTitleOnly: "Nur Titel",
    expand: "Details zeigen", collapse: "Details ausblenden",
    toCart: "In den Warenkorb", clr: "Leeren", clrBought: "Gekauftes löschen",
    addCartItem: "Hinzufügen", phCartItem: "Extra (z. B. Brot oder +2 kg Mehl)",
    boughtLabel: "Gekauft", empty: "Noch leer", added: "In den Warenkorb gelegt",
    noIngs: "Keine Zutaten im Rezept",
    ver: "Community-Rezepte", verShort: "Community", verMark: "Vom Autor geprüft",
    verSub: "Gemeinsame Auswahl zum Einstieg — markiert, wenn bereits vom Autor gekocht.",
    phTitle: "Titel", phMedia: "Foto- oder YouTube-Link", phSource: "Video- oder Quellen-URL (optional)",
    phUrl: "Link (URL)", phNote: "Notiz oder Beschreibung", phIngs: "Zutaten (1 pro Zeile)", phSteps: "Beschreibung oder Schritte",
    secs: { breakfast: "Frühstück", lunch: "Mittagessen", dinner: "Abendessen", snack: "Snack" },
    cats: { first: "Vorspeisen", second: "Hauptgerichte", salads: "Salate", sauces: "Soßen", bakery: "Backwaren", desserts: "Desserts", drinks: "Getränke", kids: "Kindermenü" }
  },
  FR: {
    h: "Accueil", allRec: "Recettes", r: "Favoris", s: "Recherche", c: "Panier", l: "Liens",
    langPickTitle: "Choisir la langue",
    helper: "Aide", helperTitle: "Aide cuisine",
    helperHint: "Entrez un nombre — estimations indicatives selon la recette et les ingrédients.",
    enterNum: "Entrez un nombre",
    mFreshToDry: "Levure fraîche (g) → Levure sèche (g)",
    mDryToFresh: "Levure sèche (g) → Levure fraîche (g)",
    mFlourCup: "Farine : tasses (250 ml) → Grammes (g)",
    mSugarTbsp: "Sucre : c. à soupe → Grammes (g)",
    mOilTbsp: "Huile / eau : c. à soupe → Millilitres (ml)",
    resFreshToDry: (v) => `≈ ${(v / 3).toFixed(1).replace(/\.0$/, "")} g levure sèche (repère ~3:1)`,
    resDryToFresh: (v) => `≈ ${Math.round(v * 3)} g levure fraîche (repère ~1:3)`,
    resFlourCup: (v) => `≈ ${Math.round(v * 155)} g farine (~155 g / tasse 250 ml)`,
    resSugarTbsp: (v) => `≈ ${Math.round(v * 20)} g sucre (~20 g / c. à soupe)`,
    resOilTbsp: (v) => `≈ ${Math.round(v * 15)} ml (~15 ml / c. à soupe)`,
    favs: "Favoris", toFav: "Favori", inFav: "Dans les favoris",
    moveToRec: "Transférer aux recettes", savedRec: "Recette enregistrée", needTitle: "Entrez un titre",
    editRecipe: "Modifier", noTags: "Sans catégorie",
    pickPhoto: "Photo de l'appareil", clearPhoto: "Retirer la photo", photoSaved: "Photo compressée et ajoutée",
    photoFail: "Impossible de traiter la photo",
    confirmDelTitle: "Confirmer la suppression",
    confirmDelAsk: (name) => name ? `Supprimer « ${name} » ? Action irréversible.` : "Supprimer cet élément ? Action irréversible.",
    secT: "MOMENT", catT: "CATÉGORIES", emptyHint: "Ajoutez votre première recette ou un lien.",
    goR: "Voir les recettes favorites", addR: "Recette", addL: "Lien", save: "Enregistrer",
    cancel: "Annuler", close: "Fermer", del: "Supprimer", open: "Ouvrir",
    translateNow: "Traduire maintenant", translating: "Traduction...", trDone: "Traduction mise à jour", trFail: "Service de traduction indisponible",
    matchTitle: "dans le titre", matchIngs: "dans les ingrédients", matchDesc: "dans la description",
    searchAllFields: "Tout", searchTitleOnly: "Titres uniquement",
    expand: "Voir la description", collapse: "Réduire la description",
    toCart: "Ajouter au panier", clr: "Vider", clrBought: "Vider achetés",
    addCartItem: "Ajouter", phCartItem: "Ajout (ex. pain ou +2 kg farine)",
    boughtLabel: "Acheté", empty: "Vide pour l'instant", added: "Ajouté au panier",
    noIngs: "Aucun ingrédient dans la recette",
    ver: "Recettes de la communauté", verShort: "Communauté", verMark: "Validé par l'auteur",
    verSub: "Sélection partagée pour débuter — la mention indique que l'auteur l'a déjà cuisiné.",
    phTitle: "Titre", phMedia: "Photo ou YouTube URL", phSource: "URL vidéo ou source (optionnel)",
    phUrl: "Lien (URL)", phNote: "Note ou description", phIngs: "Ingrédients (1 par ligne)", phSteps: "Description ou étapes",
    secs: { breakfast: "Petit-déjeuner", lunch: "Déjeuner", dinner: "Dîner", snack: "En-cas" },
    cats: { first: "Entrées & soupes", second: "Plats", salads: "Salades", sauces: "Sauces", bakery: "Pâtisserie", desserts: "Desserts", drinks: "Boissons", kids: "Menu enfant" }
  }
};

function readStore() {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const raw = window.localStorage.getItem(KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    }
    return null;
  } catch (e) {
    return null;
  }
}

function writeStore(v) {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(KEY, JSON.stringify(v));
    }
  } catch (e) {}
}

function cleanUrl(u) {
  const s = String(u || "").trim();
  return /^https?:\/\//i.test(s) ? s : "";
}

function recipeOpenUrl(r) {
  return cleanUrl(r?.sourceUrl) || cleanUrl(r?.media);
}

function mediaUri(u) {
  const raw = String(u || "").trim();
  if (!raw) return "";
  if (/^data:image\/(jpe?g|png|webp|gif);base64,/i.test(raw)) return raw;
  if (/^(file|content|ph):\/\//i.test(raw)) return raw;
  const s = cleanUrl(raw);
  const m = s.match(/(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{6,})/);
  if (m) return "https://img.youtube.com/vi/" + m[1] + "/hqdefault.jpg";
  if (/\.(jpe?g|png|webp|gif)(\?|$)/i.test(s)) return s;
  return "";
}

async function compressWebImageFile(file, maxWidth = 800, quality = 0.72) {
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const img = await new Promise((resolve, reject) => {
    const el = new window.Image();
    el.onload = () => resolve(el);
    el.onerror = reject;
    el.src = dataUrl;
  });

  const scale = Math.min(1, maxWidth / (img.width || maxWidth));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round((img.width || maxWidth) * scale));
  canvas.height = Math.max(1, Math.round((img.height || maxWidth) * scale));

  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", quality);
}

function stripBullets(text) {
  return String(text || "")
    .replace(/\*\*/g, "")
    .replace(/^\s*[\*\-•]\s*/gm, "")
    .trim();
}

function normalizeSearch(text) {
  return stripBullets(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stemToken(token) {
  const t = String(token || "").trim();
  if (t.length <= 5) return t;
  return t.slice(0, t.length - 1);
}

function includesSmart(hay, term) {
  if (!hay || !term) return false;
  if (hay.includes(term)) return true;
  if (term.length >= 6) {
    const stem = stemToken(term);
    if (hay.includes(stem)) return true;
  }
  return false;
}

function searchRecipeMatch(recipe, query, tr, titleOnly = false) {
  const normQuery = normalizeSearch(query);
  const allTokens = normQuery.split(" ").filter(Boolean);
  if (!allTokens.length) return { matched: false, score: 0, field: null };

  const meaningful = allTokens.filter((w) => !STOP_WORDS.has(w));
  const terms = meaningful.length ? meaningful : allTokens;

  const titleText = normalizeSearch([recipe?.title, tr(recipe?.title)].join(" "));
  const ingsList = normalizeIngs(recipe?.ings);
  const ingsText = normalizeSearch([...ingsList, ...ingsList.map(tr)].join(" "));
  const descText = normalizeSearch([recipe?.steps, tr(recipe?.steps)].join(" "));
  const allText = titleOnly ? titleText : [titleText, ingsText, descText].join(" ");

  // Если слов >= 2, требуем совпадения всех значимых слов хотя бы где-то в карточке
  if (terms.length >= 2) {
    const allPresent = terms.every((term) => includesSmart(allText, term));
    if (!allPresent) return { matched: false, score: 0, field: null };
  }

  let score = 0;
  let titleHits = 0;
  let ingsHits = 0;
  let descHits = 0;

  if (normQuery.length >= 4 && titleText.includes(normQuery)) {
    score += 360;
    titleHits += 1;
  }

  for (const term of terms) {
    if (includesSmart(titleText, term)) {
      score += 120;
      titleHits += 1;
    } else if (!titleOnly && includesSmart(ingsText, term)) {
      score += 45;
      ingsHits += 1;
    } else if (!titleOnly && includesSmart(descText, term)) {
      score += 15;
      descHits += 1;
    }
  }

  if (score === 0) return { matched: false, score: 0, field: null };
  if (terms.length > 1 && titleHits === terms.length) {
    score += 180;
  }

  const field = titleHits > 0 ? "title" : ingsHits > 0 ? "ingredients" : "description";
  return { matched: true, score, field };
}

function isJunkCartLine(line) {
  const s = String(line || "").trim();
  if (!s || s.length < 2) return true;
  if (/^https?:\/\//i.test(s)) return true;
  if (/^(рецепт|інгредієнти|ингредиенты|приготування|приготовление|опис|описание|кроки|шаги|ingredients?|directions?|notes?|source)[:\s]*$/i.test(s)) {
    return true;
  }
  return false;
}

function parseCartLines(raw) {
  const lines = normalizeIngs(raw);
  const out = [];
  for (const line of lines) {
    const cleaned = stripBullets(line).replace(/\s+/g, " ").trim();
    if (!cleaned || isJunkCartLine(cleaned)) continue;
    const splitByQty = cleaned.split(/\s+(?=(?:\d+[.,]?\d*\s*(?:кг|г|гр|мл|л|ст\.?\s*л\.?|ч\.?\s*л\.?|шт)\b))/i);
    if (splitByQty.length > 1) {
      for (const part of splitByQty) {
        const p = stripBullets(part).trim();
        if (p && !isJunkCartLine(p)) out.push(p);
      }
    } else {
      out.push(cleaned);
    }
  }
  return out;
}

function detLang(text, targetLang = "") {
  const s = String(text || "");
  if (/[іїєґ]/i.test(s)) return "uk";
  if (/[ыэъё]/i.test(s)) return "ru";
  if (/[а-яА-Я]/.test(s)) {
    return targetLang === "RU" ? "uk" : "ru";
  }
  if (/[äöüß]/i.test(s)) return "de";
  if (/[áéíóúñ¿¡]/i.test(s)) return "es";
  if (/[àâçèéêëîïôùûüÿœ]/i.test(s)) return "fr";
  return "en";
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function splitChunks(text, maxLen = 400) {
  const s = stripBullets(text);
  if (!s) return [];
  if (s.length <= maxLen) return [s];
  const parts = [];
  let rest = s;
  while (rest.length > 0) {
    if (rest.length <= maxLen) {
      parts.push(rest);
      break;
    }
    let cut = rest.lastIndexOf(". ", maxLen);
    if (cut < 80) cut = rest.lastIndexOf(" ", maxLen);
    if (cut < 40) cut = maxLen;
    parts.push(rest.slice(0, cut + 1).trim());
    rest = rest.slice(cut + 1).trim();
  }
  return parts.filter(Boolean);
}

async function trSingleChunk(chunk, from, to) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const gUrl =
        "https://translate.googleapis.com/translate_a/single?client=gtx&sl=" +
        from +
        "&tl=" +
        to +
        "&dt=t&q=" +
        encodeURIComponent(chunk);
      const r2 = await fetch(gUrl);
      if (r2.ok) {
        const d2 = await r2.json();
        const out2 = Array.isArray(d2 && d2[0])
          ? d2[0].map((part) => (part && part[0]) || "").join("").trim()
          : "";
        if (out2) return { text: stripBullets(out2), ok: true };
      }
    } catch (e) {}

    try {
      const endpoint = "https://api.mymemory.translated.net/get?q=";
      const pair = "&langpair=" + from + "|" + to;
      const r = await fetch(endpoint + encodeURIComponent(chunk) + pair);
      if (r.ok) {
        const d = await r.json();
        const out = d && d.responseData && d.responseData.translatedText;
        if (out && !/MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID LANGUAGE PAIR/i.test(out)) {
          return { text: stripBullets(out), ok: true };
        }
      }
    } catch (e) {}

    if (attempt === 0) await sleep(280);
  }

  return { text: chunk, ok: false };
}

async function trApi(text, targetLang) {
  const clean = stripBullets(text);
  const to = API_L[targetLang] || "uk";
  if (!clean) return { text: "", ok: true };
  const from = detLang(clean, targetLang);
  if (from === to) return { text: clean, ok: true };

  const chunks = splitChunks(clean, 400);
  const translated = [];
  let anyOk = false;
  for (let i = 0; i < chunks.length; i++) {
    const res = await trSingleChunk(chunks[i], from, to);
    translated.push(res.text);
    if (res.ok) anyOk = true;
    if (i < chunks.length - 1) await sleep(140);
  }
  return { text: translated.join(" ").trim(), ok: anyOk };
}

function normalizeIngs(raw) {
  if (Array.isArray(raw)) {
    return raw.map((x) => stripBullets(x)).filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw.split(/\r?\n/).map((x) => stripBullets(x)).filter(Boolean);
  }
  return [];
}

function normalizeRecipeSecs(r) {
  if (Array.isArray(r?.secs)) {
    return [...new Set(r.secs.filter((x) => SECS.includes(x)))];
  }
  if (r?.sec && SECS.includes(r.sec)) return [r.sec];
  return [];
}

function normalizeRecipeCats(r) {
  if (Array.isArray(r?.cats)) {
    return [...new Set(r.cats.filter((x) => CATS.includes(x)))];
  }
  if (r?.cat && CATS.includes(r.cat)) return [r.cat];
  return [];
}

function formatMilestoneCount(n) {
  const count = Number(n) || 0;
  if (count < 100) return String(count);
  return `${Math.floor(count / 100) * 100}+`;
}

function normalizeCartItems(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.map((item, idx) => ({
    id: item?.id || `cart-${idx}`,
    text: String(item?.text || ""),
    recipeTitle: String(item?.recipeTitle || ""),
    bought: Boolean(item?.bought),
  }));
}

export default function App() {
  const init = readStore() || {};
  const [lang, setLang] = useState(LANGS.includes(init.lang) ? init.lang : "UK");
  const [langModal, setLangModal] = useState(false);
  const [tab, setTab] = useState("home");
  const [sec, setSec] = useState("");
  const [cat, setCat] = useState("");
  const [q, setQ] = useState("");
  const [titleOnlySearch, setTitleOnlySearch] = useState(false);
  const [recipes, setRecipes] = useState(Array.isArray(init.recipes) ? init.recipes : []);
  const [links, setLinks] = useState(Array.isArray(init.links) ? init.links : []);
  const [openLinks, setOpenLinks] = useState({});
  const [cart, setCart] = useState(() => normalizeCartItems(init.cart));
  const [customCartText, setCustomCartText] = useState("");
  const [cache, setCache] = useState(init.cache && typeof init.cache === "object" ? init.cache : {});
  const [translatingRecipe, setTranslatingRecipe] = useState(false);
  const [trProgress, setTrProgress] = useState("");
  const [heroBroken, setHeroBroken] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [editingRecipeId, setEditingRecipeId] = useState(null);
  const [pendingDel, setPendingDel] = useState(null);
  const [rModal, setRModal] = useState(false);
  const [movingLinkId, setMovingLinkId] = useState(null);
  const [lModal, setLModal] = useState(false);
  const [hModal, setHModal] = useState(false);
  const [calcMode, setCalcMode] = useState("freshToDry");
  const [calcVal, setCalcVal] = useState("20");
  const [title, setTitle] = useState("");
  const [media, setMedia] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [ings, setIngs] = useState("");
  const [steps, setSteps] = useState("");
  const [formSecs, setFormSecs] = useState([]);
  const [formCats, setFormCats] = useState([]);
  const [rFav, setRFav] = useState(false);
  const [rVer, setRVer] = useState(false);
  const [lTitle, setLTitle] = useState("");
  const [lUrl, setLUrl] = useState("");
  const [lIngs, setLIngs] = useState("");
  const [lNote, setLNote] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    writeStore({ lang, recipes, links, cart, cache });
  }, [lang, recipes, links, cart, cache]);

  const tr = useCallback((x) => {
    const clean = stripBullets(x);
    if (!clean) return "";
    return cache[lang + "::" + clean] || clean;
  }, [cache, lang]);

  const translateItemsToCache = useCallback(async (items, targetLang, showToast = false, force = false) => {
    const unique = [...new Set((items || []).map(stripBullets).filter(Boolean))];
    const missing = force
      ? unique
      : unique.filter((item) => !(targetLang + "::" + item in cache));

    if (!missing.length) {
      setTrProgress(`${unique.length}/${unique.length}`);
      if (showToast) notify(`${T[targetLang]?.trDone || "OK"} (${unique.length}/${unique.length})`);
      return true;
    }

    setTranslatingRecipe(true);
    setTrProgress(`0/${unique.length}`);
    const updates = {};
    let okCount = force ? 0 : unique.length - missing.length;
    for (const item of missing) {
      try {
        const res = await trApi(item, targetLang);
        if (res.ok) {
          updates[targetLang + "::" + item] = res.text;
          okCount += 1;
        }
      } catch (e) {}
      setTrProgress(`${okCount}/${unique.length}`);
      await sleep(160);
    }
    setTranslatingRecipe(false);

    if (Object.keys(updates).length) {
      setCache((p) => ({ ...p, ...updates }));
    }
    if (showToast) {
      const dict = T[targetLang] || T.UK;
      notify(okCount > 0 ? `${dict.trDone} (${okCount}/${unique.length})` : dict.trFail);
    }
    return okCount > 0;
  }, [cache]);

  useEffect(() => {
    let alive = true;
    const priorityRecipes = [
      ...recipes.filter((r) => r.verified),
      ...recipes.filter((r) => !r.verified)
    ];
    const bag = [];
    priorityRecipes.forEach((r) => {
      if (r.title) bag.push(r.title);
      if (r.steps) bag.push(r.steps);
      normalizeIngs(r.ings).forEach((x) => bag.push(x));
    });
    links.forEach((l) => {
      if (l.title) bag.push(l.title);
      if (l.note) bag.push(l.note);
      normalizeIngs(l.ings).forEach((x) => bag.push(x));
    });

    const todo = [...new Set(bag.map(stripBullets).filter(Boolean))]
      .filter((x) => !(lang + "::" + x in cache))
      .slice(0, 24);
    if (!todo.length) return;

    (async () => {
      const next = {};
      for (const item of todo) {
        if (!alive) return;
        try {
          const res = await trApi(item, lang);
          if (res.ok) {
            next[lang + "::" + item] = res.text;
          }
        } catch (e) {}
        await sleep(180);
      }
      if (alive && Object.keys(next).length) {
        setCache((p) => ({ ...p, ...next }));
      }
    })();

    return () => {
      alive = false;
    };
  }, [lang, recipes, links, cache]);

  const active = recipes.find((r) => r.id === openId) || null;

  useEffect(() => {
    if (!active) return;
    setTrProgress("");
    const items = [active.title, active.steps, ...normalizeIngs(active.ings)].filter(Boolean);
    const hasMissing = items.some((item) => !(lang + "::" + stripBullets(item) in cache));
    if (!hasMissing) return;

    let cancelled = false;
    (async () => {
      if (cancelled) return;
      await translateItemsToCache(items, lang, false, false);
    })();
    return () => {
      cancelled = true;
    };
  }, [active, lang, cache, translateItemsToCache]);

  function notify(m) {
    setToast(m);
    setTimeout(() => setToast(""), 1800);
  }

  async function translateRecipeNow(r) {
    if (!r || translatingRecipe) return;
    const items = [r.title, r.steps, ...normalizeIngs(r.ings)].filter(Boolean);
    await translateItemsToCache(items, lang, true, true);
  }

  function toggleLinkNote(id) {
    setOpenLinks((p) => ({ ...p, [id]: !p[id] }));
  }

  function askDelete(kind, id, itemTitle) {
    setPendingDel({ kind, id, name: tr(itemTitle) || itemTitle || "" });
  }

  function confirmDelete() {
    if (!pendingDel) return;
    if (pendingDel.kind === "recipe") {
      setRecipes((p) => p.filter((x) => x.id !== pendingDel.id));
      if (openId === pendingDel.id) setOpenId(null);
    } else if (pendingDel.kind === "link") {
      setLinks((p) => p.filter((x) => x.id !== pendingDel.id));
    }
    setPendingDel(null);
  }

  function resetRecipeForm(defaults = {}) {
    setEditingRecipeId(defaults.editingId || null);
    setMovingLinkId(defaults.movingLinkId || null);
    setFormSecs(defaults.secs || []);
    setFormCats(defaults.cats || []);
    setTitle(defaults.title || "");
    setMedia(defaults.media || "");
    setSourceUrl(defaults.sourceUrl || "");
    setIngs(defaults.ings || "");
    setSteps(defaults.steps || "");
    setRFav(Boolean(defaults.favorite));
    setRVer(Boolean(defaults.verified));
  }

  function startEditRecipe(r) {
    setOpenId(null);
    resetRecipeForm({
      editingId: r.id,
      secs: normalizeRecipeSecs(r),
      cats: normalizeRecipeCats(r),
      title: r.title || "",
      media: r.media || "",
      sourceUrl: r.sourceUrl || "",
      ings: normalizeIngs(r.ings).join("\n"),
      steps: r.steps || "",
      favorite: Boolean(r.favorite),
      verified: Boolean(r.verified),
    });
    setRModal(true);
  }

  function handlePickPhoto() {
    if (Platform.OS === "web" && typeof document !== "undefined") {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.onchange = async () => {
        const file = input.files && input.files[0];
        if (!file) return;
        try {
          const compressed = await compressWebImageFile(file, 800, 0.72);
          setMedia(compressed);
          notify(t.photoSaved);
        } catch (e) {
          notify(t.photoFail);
        }
      };
      input.click();
      return;
    }
    notify("expo-image-picker");
  }

  const t = T[lang] || T.UK;
  const verifiedRecipes = recipes.filter((r) => Boolean(r.verified));
  const verifiedCount = verifiedRecipes.length;
  const favRecipes = recipes.filter((r) => Boolean(r.favorite));

  const parsedNum = parseFloat(String(calcVal || "").replace(",", "."));
  const hasValidNum = !Number.isNaN(parsedNum) && parsedNum > 0;

  function calcOutputText() {
    if (!hasValidNum) return "—";
    if (calcMode === "freshToDry") return t.resFreshToDry(parsedNum);
    if (calcMode === "dryToFresh") return t.resDryToFresh(parsedNum);
    if (calcMode === "flourCup") return t.resFlourCup(parsedNum);
    if (calcMode === "sugarTbsp") return t.resSugarTbsp(parsedNum);
    return t.resOilTbsp(parsedNum);
  }

  const nq = normalizeSearch(q);
  const onlyFavView = tab === "favorites";

  const filtered = recipes.filter((r) => {
    if (onlyFavView && !r.favorite) return false;
    const rSecs = normalizeRecipeSecs(r);
    const rCats = normalizeRecipeCats(r);
    if (sec && !rSecs.includes(sec)) return false;
    if (cat && !rCats.includes(cat)) return false;
    if (!nq) return true;
    return searchRecipeMatch(r, nq, tr, false).matched;
  });

  const sRecipes = nq
    ? recipes
        .map((r) => ({ recipe: r, match: searchRecipeMatch(r, nq, tr, titleOnlySearch) }))
        .filter((x) => x.match.matched)
        .sort((a, b) => b.match.score - a.match.score)
    : [];

  const sLinks = nq
    ? links.filter((l) => {
        const lIngs = normalizeIngs(l.ings);
        const hay = normalizeSearch(
          titleOnlySearch
            ? [l.title, tr(l.title)].join(" ")
            : [l.title, tr(l.title), l.note, tr(l.note), l.url, ...lIngs, ...lIngs.map(tr)].join(" ")
        );
        const tokens = nq.split(" ").filter(Boolean);
        const meaningful = tokens.filter((w) => !STOP_WORDS.has(w));
        const terms = meaningful.length ? meaningful : tokens;
        if (terms.length >= 2) {
          return terms.every((term) => includesSmart(hay, term));
        }
        return terms.some((term) => includesSmart(hay, term));
      })
    : [];

  function matchLabel(field) {
    if (field === "title") return t.matchTitle;
    if (field === "ingredients") return t.matchIngs;
    return t.matchDesc;
  }

  function saveRecipe() {
    if (!title.trim()) {
      notify(t.needTitle);
      return;
    }
    const isEditing = Boolean(editingRecipeId);
    const isFromLink = !isEditing && Boolean(movingLinkId);
    const isFav = isFromLink ? false : Boolean(rFav);
    const finalSecs = [...new Set(formSecs)];
    const finalCats = [...new Set(formCats)];
    const item = {
      id: editingRecipeId || String(Date.now()),
      title: title.trim(),
      secs: finalSecs,
      cats: finalCats,
      sec: finalSecs[0] || "",
      cat: finalCats[0] || "",
      favorite: isFav,
      verified: Boolean(rVer),
      media: media.trim(),
      sourceUrl: sourceUrl.trim(),
      ings: normalizeIngs(ings),
      steps: stripBullets(steps)
    };
    setRecipes((prev) =>
      isEditing
        ? prev.map((r) => (r.id === editingRecipeId ? { ...r, ...item } : r))
        : [item, ...prev]
    );
    if (isFromLink) {
      setLinks((prev) => prev.filter((l) => l.id !== movingLinkId));
    }
    resetRecipeForm();
    setSec("");
    setCat("");
    setTab("recipes");
    setRModal(false);
    notify(t.savedRec);
  }

  function saveLink() {
    if (!lTitle.trim()) return;
    setLinks((prev) => [
      {
        id: String(Date.now()),
        title: lTitle.trim(),
        url: lUrl.trim(),
        ings: normalizeIngs(lIngs),
        note: stripBullets(lNote),
        verified: false
      },
      ...prev
    ]);
    setLTitle("");
    setLUrl("");
    setLIngs("");
    setLNote("");
    setLModal(false);
  }

  function moveLink(l) {
    const linkIngs = normalizeIngs(l.ings);
    const autoThumb = mediaUri(l.url);
    resetRecipeForm({
      movingLinkId: l.id,
      title: l.title || "",
      media: autoThumb || "",
      sourceUrl: l.url || "",
      ings: linkIngs.join("\n"),
      steps: l.note || "",
    });
    setSec("");
    setCat("");
    setRModal(true);
  }

  function toggleFav(id) {
    setRecipes((p) => p.map((r) => (r.id === id ? { ...r, favorite: !r.favorite } : r)));
  }

  function toggleRecipeVer(id) {
    setRecipes((p) => p.map((r) => (r.id === id ? { ...r, verified: !r.verified } : r)));
  }

  function addCart(r) {
    const cleanIngs = parseCartLines(r && r.ings);
    if (!cleanIngs.length) {
      notify(t.noIngs);
      return;
    }
    const nowTime = Date.now();
    const recLabel = r?.title ? tr(r.title) : "";
    const addedItems = cleanIngs.map((text, idx) => {
      const rand = Math.random().toString(36).slice(2, 6);
      return {
        id: nowTime + "-" + idx + "-" + rand,
        text: tr(text),
        recipeTitle: recLabel,
        bought: false,
      };
    });

    setCart((prev) => [...normalizeCartItems(prev), ...addedItems]);
    notify(`${t.added} (${addedItems.length})`);
  }

  function addCustomCartItem() {
    const parsed = parseCartLines(customCartText);
    if (!parsed.length) return;
    const nowTime = Date.now();
    const newItems = parsed.map((text, idx) => ({
      id: `${nowTime}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      text,
      recipeTitle: "",
      bought: false,
    }));
    setCart((prev) => [...newItems, ...normalizeCartItems(prev)]);
    setCustomCartText("");
  }

  function toggleCartBought(id) {
    setCart((prev) =>
      normalizeCartItems(prev).map((item) =>
        item.id === id ? { ...item, bought: !item.bought } : item
      )
    );
  }

  function clearBoughtCart() {
    setCart((prev) => normalizeCartItems(prev).filter((item) => !item.bought));
  }

  function removeCartItem(id) {
    setCart((prev) => normalizeCartItems(prev).filter((item) => item.id !== id));
  }

  const orderedCart = [
    ...cart.filter((item) => !item.bought),
    ...cart.filter((item) => item.bought),
  ];
  const boughtCount = cart.filter((item) => item.bought).length;

  const isHome = tab === "home";
  const isRecipeList = tab === "recipes" || tab === "favorites";
  const isVerifiedTab = tab === "verified";

  return (
    <SafeAreaView style={[st.safe, isHome && { backgroundColor: HOME_BG }]}>
      <View style={[st.screenRoot, isHome && { backgroundColor: HOME_BG }]}>
        <View style={[st.top, isHome && st.topHome]}>
          <View style={st.topLeft}>
            <TouchableOpacity style={[st.scaleBtn, isHome && st.scaleBtnHome]} onPress={() => setHModal(true)}>
              <MaterialCommunityIcons name="scale-balance" size={15} color={C.forest} />
              <Text style={st.scaleT} numberOfLines={1}>{t.helper}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                st.verTopBtn,
                isHome && st.scaleBtnHome,
                isVerifiedTab && st.verTopBtnOn
              ]}
              onPress={() => setTab(isVerifiedTab ? "home" : "verified")}
            >
              <Feather name="check-circle" size={14} color={isVerifiedTab ? C.white : C.forest} />
              <Text style={[st.verTopT, isVerifiedTab && st.verTopTon]} numberOfLines={1}>
                {t.verShort} ({formatMilestoneCount(verifiedCount)})
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[st.langPickBtn, isHome && st.scaleBtnHome]}
            onPress={() => setLangModal(true)}
          >
            <Feather name="globe" size={14} color={C.forest} />
            <Text style={st.langPickT} numberOfLines={1}>{lang}</Text>
            <Feather name="chevron-down" size={14} color={C.forest} />
          </TouchableOpacity>
        </View>

        {toast ? (
          <View style={st.toast}>
            <Text style={st.toastT}>{toast}</Text>
          </View>
        ) : null}

        <View style={st.body}>
          <ScrollView style={st.scrollOverlay} contentContainerStyle={st.bodyContent}>
            {isHome && (
              <View style={st.homeSplit}>
                <View style={st.sideCol}>
                  <View style={st.secHead}>
                    <MaterialCommunityIcons name="sprout-outline" size={15} color={C.pMain} />
                    <Text style={st.lbl} numberOfLines={1}>{t.catT}</Text>
                  </View>
                  <View style={st.sideList}>
                    {CATS.map((c) => (
                      <TouchableOpacity
                        key={c}
                        style={[st.sideTile, cat === c && st.tileOn]}
                        onPress={() => {
                          setSec("");
                          setCat(cat === c ? "" : c);
                          setTab("recipes");
                        }}
                      >
                        <View style={st.sideIconBadge}>
                          <TileGlyph name={c} size={19} />
                        </View>
                        <Text style={st.sideTileT} numberOfLines={2}>{t.cats[c]}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View style={st.mainCol}>
                  <View style={st.heroFrameOuter}>
                    <View style={st.centerArtBox}>
                      {HERO_SOURCE && !heroBroken ? (
                        <Image
                          source={HERO_SOURCE}
                          style={st.centerArtImg}
                          resizeMode="cover"
                          onError={() => setHeroBroken(true)}
                        />
                      ) : (
                        <View style={st.centerArtFallback}>
                          <MaterialCommunityIcons name="leaf-maple" size={32} color={C.forest} />
                          <Text style={st.centerArtTitle}>Lovely Cookbook</Text>
                          <Text style={st.centerArtHint}>olive-hero.png</Text>
                        </View>
                      )}
                    </View>
                  </View>

                  <View style={st.peachZone}>
                    <View style={st.secHead}>
                      <Feather name="sun" size={14} color={C.forest} />
                      <Text style={st.lbl}>{t.secT}</Text>
                    </View>
                    <View style={st.grid2}>
                      {SECS.map((s) => (
                        <TouchableOpacity
                          key={s}
                          style={[st.tile2, sec === s && st.tileOn]}
                          onPress={() => {
                            setCat("");
                            setSec(sec === s ? "" : s);
                            setTab("recipes");
                          }}
                        >
                          <View style={st.iconBadge}>
                            <TileGlyph name={s} size={21} />
                          </View>
                          <Text style={st.tileT} numberOfLines={1}>{t.secs[s]}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                </View>
              </View>
            )}

            {isVerifiedTab && (
              <View>
                <View style={st.between}>
                  <View style={st.verTitleBlock}>
                    <Text style={st.h2}>{t.ver} ({formatMilestoneCount(verifiedCount)})</Text>
                    <Text style={st.sub}>{t.verSub}</Text>
                  </View>
                </View>

                {!verifiedCount && (
                  <View style={st.card}>
                    <Text style={st.sub}>{t.empty}</Text>
                  </View>
                )}

                {verifiedRecipes.map((r) => {
                  const rIngs = normalizeIngs(r.ings);
                  const openUrl = recipeOpenUrl(r);
                  return (
                    <View key={"vr-" + r.id} style={st.card}>
                      <TouchableOpacity onPress={() => setOpenId(r.id)}>
                        {!!mediaUri(r.media) && (
                          <Image source={{ uri: mediaUri(r.media) }} style={st.img} resizeMode="cover" />
                        )}
                        <Text style={st.title}>{tr(r.title)}</Text>
                        <Text style={st.sub}>{t.allRec} · {t.verMark}</Text>
                        {!!rIngs.length && (
                          <View style={st.ingList}>
                            {rIngs.map((x, idx) => (
                              <Text key={idx} style={st.ingLine}>• {tr(x)}</Text>
                            ))}
                          </View>
                        )}
                        {r.steps ? (
                          <Text style={st.line} numberOfLines={3}>{tr(r.steps)}</Text>
                        ) : null}
                      </TouchableOpacity>
                      <View style={st.between}>
                        {!!rIngs.length && (
                          <TouchableOpacity style={st.chip} onPress={() => addCart(r)}>
                            <Text style={st.chipT}>{t.toCart}</Text>
                          </TouchableOpacity>
                        )}
                        {!!openUrl && (
                          <TouchableOpacity style={st.chip} onPress={() => Linking.openURL(openUrl)}>
                            <Text style={st.chipT}>{t.open}</Text>
                          </TouchableOpacity>
                        )}
                        <TouchableOpacity style={st.chip} onPress={() => startEditRecipe(r)}>
                          <Text style={st.chipT}>{t.editRecipe}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[st.chip, st.chipOn]} onPress={() => toggleRecipeVer(r.id)}>
                          <Text style={st.chipT}>✓ {t.verMark}</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                })}
              </View>
            )}

            {isRecipeList && (
              <View>
                <View style={st.between}>
                  <Text style={st.h2}>
                    {onlyFavView
                      ? `${t.r} (${formatMilestoneCount(favRecipes.length)})`
                      : `${t.allRec} (${formatMilestoneCount(recipes.length)})`}
                  </Text>
                  <TouchableOpacity
                    style={st.btn}
                    onPress={() => {
                      resetRecipeForm({ favorite: onlyFavView });
                      setRModal(true);
                    }}
                  >
                    <Text style={st.btnT}>+ {t.addR}</Text>
                  </TouchableOpacity>
                </View>

                {(!!sec || !!cat) && (
                  <View style={st.wrap}>
                    {!!sec && (
                      <TouchableOpacity style={[st.chip, st.chipOn]} onPress={() => setSec("")}>
                        <Text style={st.chipT}>{t.secs[sec]} x</Text>
                      </TouchableOpacity>
                    )}
                    {!!cat && (
                      <TouchableOpacity style={[st.chip, st.chipOn]} onPress={() => setCat("")}>
                        <Text style={st.chipT}>{t.cats[cat]} x</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}

                {!filtered.length && (
                  <View style={st.card}>
                    <Text style={st.sub}>{t.empty}</Text>
                  </View>
                )}

                {filtered.map((r) => {
                  const rIngs = normalizeIngs(r.ings);
                  const rSecs = normalizeRecipeSecs(r);
                  const rCats = normalizeRecipeCats(r);
                  const openUrl = recipeOpenUrl(r);
                  const tagLabels = [
                    ...rSecs.map((s) => t.secs[s]),
                    ...rCats.map((c) => t.cats[c])
                  ];
                  return (
                    <View key={r.id} style={st.card}>
                      <TouchableOpacity onPress={() => setOpenId(r.id)}>
                        {!!mediaUri(r.media) && (
                          <Image source={{ uri: mediaUri(r.media) }} style={st.img} resizeMode="cover" />
                        )}
                        <Text style={st.title}>{tr(r.title)}</Text>
                        {!!rIngs.length && (
                          <View style={st.ingList}>
                            {rIngs.map((x, idx) => (
                              <Text key={idx} style={st.ingLine}>• {tr(x)}</Text>
                            ))}
                          </View>
                        )}
                        {r.steps ? (
                          <Text style={st.line} numberOfLines={3}>{tr(r.steps)}</Text>
                        ) : null}
                      </TouchableOpacity>
                      <View style={st.metaRow}>
                        <Text style={st.metaText}>
                          {tagLabels.length ? tagLabels.join(" · ") : t.noTags}
                        </Text>
                        <TouchableOpacity style={st.metaEditBtn} onPress={() => startEditRecipe(r)}>
                          <Text style={st.metaEditT}>{t.editRecipe}</Text>
                        </TouchableOpacity>
                      </View>
                      <View style={st.between}>
                        <TouchableOpacity style={[st.chip, r.favorite && st.chipOn]} onPress={() => toggleFav(r.id)}>
                          <Text style={st.chipT}>{r.favorite ? t.inFav : t.toFav}</Text>
                        </TouchableOpacity>
                        {!!rIngs.length && (
                          <TouchableOpacity style={st.chip} onPress={() => addCart(r)}>
                            <Text style={st.chipT}>{t.toCart}</Text>
                          </TouchableOpacity>
                        )}
                        {!!openUrl && (
                          <TouchableOpacity style={st.chip} onPress={() => Linking.openURL(openUrl)}>
                            <Text style={st.chipT}>{t.open}</Text>
                          </TouchableOpacity>
                        )}
                      </View>
                      <View style={st.dangerRow}>
                        <TouchableOpacity style={[st.chip, r.verified && st.chipOn]} onPress={() => toggleRecipeVer(r.id)}>
                          <Text style={st.chipT}>{r.verified ? "✓ " + t.verMark : t.verMark}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={st.del} onPress={() => askDelete("recipe", r.id, r.title)}>
                          <Text style={st.delT}>{t.del}</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                })}
              </View>
            )}

            {tab === "search" && (
              <View>
                <TextInput style={st.inp} value={q} onChangeText={setQ} placeholder={t.s} placeholderTextColor={C.muted} />
                <View style={st.wrap}>
                  <TouchableOpacity
                    style={[st.chip, !titleOnlySearch && st.chipOn]}
                    onPress={() => setTitleOnlySearch(false)}
                  >
                    <Text style={st.chipT}>{t.searchAllFields}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[st.chip, titleOnlySearch && st.chipOn]}
                    onPress={() => setTitleOnlySearch(true)}
                  >
                    <Text style={st.chipT}>{t.searchTitleOnly}</Text>
                  </TouchableOpacity>
                </View>
                {!nq ? (
                  <Text style={st.sub}>{t.s}</Text>
                ) : (
                  <View>
                    {sRecipes.map(({ recipe: r, match }) => (
                      <TouchableOpacity key={"sr-" + r.id} style={st.card} onPress={() => setOpenId(r.id)}>
                        <Text style={st.title}>{tr(r.title)}</Text>
                        <Text style={st.sub}>{t.allRec} · {matchLabel(match.field)}</Text>
                        {r.steps ? (
                          <Text style={st.line} numberOfLines={3}>{tr(r.steps)}</Text>
                        ) : null}
                      </TouchableOpacity>
                    ))}
                    {sLinks.map((l) => (
                      <View key={"sl-" + l.id} style={st.card}>
                        <Text style={st.title}>{tr(l.title)}</Text>
                        <Text style={st.sub}>{t.l}</Text>
                        {!!normalizeIngs(l.ings).length && (
                          <Text style={st.sub}>{normalizeIngs(l.ings).map(tr).join(" · ")}</Text>
                        )}
                        {!!l.note && <Text style={st.line}>{tr(l.note)}</Text>}
                        <View style={st.between}>
                          {!!cleanUrl(l.url) && (
                            <TouchableOpacity style={st.chip} onPress={() => Linking.openURL(cleanUrl(l.url))}>
                              <Text style={st.chipT}>{t.open}</Text>
                            </TouchableOpacity>
                          )}
                          <TouchableOpacity style={st.chip} onPress={() => moveLink(l)}>
                            <Text style={st.chipT}>{t.moveToRec}</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    ))}
                    {!sRecipes.length && !sLinks.length && <Text style={st.sub}>{t.empty}</Text>}
                  </View>
                )}
              </View>
            )}

            {tab === "cart" && (
              <View>
                <View style={st.between}>
                  <Text style={st.h2}>
                    {t.c} ({formatMilestoneCount(cart.length - boughtCount)}/{formatMilestoneCount(cart.length)})
                  </Text>
                  <View style={st.cartActions}>
                    {boughtCount > 0 && (
                      <TouchableOpacity style={[st.chip, st.chipOn]} onPress={clearBoughtCart}>
                        <Text style={st.chipT}>{t.clrBought} ({boughtCount})</Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity style={st.chip} onPress={() => setCart([])}>
                      <Text style={st.chipT}>{t.clr}</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={st.cartAddRow}>
                  <TextInput
                    style={[st.inp, st.cartAddInp]}
                    value={customCartText}
                    onChangeText={setCustomCartText}
                    placeholder={t.phCartItem}
                    placeholderTextColor={C.muted}
                    onSubmitEditing={addCustomCartItem}
                  />
                  <TouchableOpacity style={st.cartAddBtn} onPress={addCustomCartItem}>
                    <Text style={st.btnT}>{t.addCartItem}</Text>
                  </TouchableOpacity>
                </View>

                {!cart.length && (
                  <View style={st.card}>
                    <Text style={st.sub}>{t.empty}</Text>
                  </View>
                )}
                {orderedCart.map((x) => (
                  <View key={x.id} style={[st.card, st.cartItemRow, x.bought && st.cartItemBought]}>
                    <TouchableOpacity style={st.cartCheckBtn} onPress={() => toggleCartBought(x.id)}>
                      <View style={[st.checkbox, x.bought && st.checkboxOn]}>
                        {x.bought && <Feather name="check" size={14} color={C.white} />}
                      </View>
                      <View style={st.cartItemText}>
                        <Text style={[st.line, x.bought && st.cartTextBought]}>{x.text}</Text>
                        {!!x.recipeTitle && (
                          <Text style={st.cartRecipeTag} numberOfLines={1}>
                            {x.recipeTitle}{x.bought ? ` · ${t.boughtLabel}` : ""}
                          </Text>
                        )}
                      </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={st.del} onPress={() => removeCartItem(x.id)}>
                      <Text style={st.delT}>x</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {tab === "links" && (
              <View>
                <View style={st.between}>
                  <Text style={st.h2}>{t.l} ({formatMilestoneCount(links.length)})</Text>
                  <TouchableOpacity
                    style={st.btn}
                    onPress={() => {
                      setLTitle("");
                      setLUrl("");
                      setLIngs("");
                      setLNote("");
                      setLModal(true);
                    }}
                  >
                    <Text style={st.btnT}>+ {t.addL}</Text>
                  </TouchableOpacity>
                </View>
                {links.map((l) => {
                  const isOpen = Boolean(openLinks[l.id]);
                  const lIngsList = normalizeIngs(l.ings);
                  return (
                    <View key={l.id} style={st.card}>
                      {!!mediaUri(l.url) && (
                        <Image source={{ uri: mediaUri(l.url) }} style={st.img} resizeMode="cover" />
                      )}
                      <Text style={st.title}>{tr(l.title)}</Text>
                      {!!lIngsList.length && (
                        <Text style={st.sub}>{lIngsList.map(tr).join(" · ")}</Text>
                      )}
                      {!!l.note && (
                        <View style={st.noteBox}>
                          <TouchableOpacity style={st.expandBtn} onPress={() => toggleLinkNote(l.id)}>
                            <Text style={st.expandT}>{isOpen ? t.collapse : t.expand}</Text>
                            <Feather name={isOpen ? "chevron-up" : "chevron-down"} size={15} color={C.forest} />
                          </TouchableOpacity>
                          {isOpen && <Text style={st.line}>{tr(l.note)}</Text>}
                        </View>
                      )}
                      <View style={st.between}>
                        {!!cleanUrl(l.url) && (
                          <TouchableOpacity style={st.chip} onPress={() => Linking.openURL(cleanUrl(l.url))}>
                            <Text style={st.chipT}>{t.open}</Text>
                          </TouchableOpacity>
                        )}
                        <TouchableOpacity style={st.chip} onPress={() => moveLink(l)}>
                          <Text style={st.chipT}>{t.moveToRec}</Text>
                        </TouchableOpacity>
                      </View>
                      <View style={st.dangerRow}>
                        <View />
                        <TouchableOpacity style={st.del} onPress={() => askDelete("link", l.id, l.title)}>
                          <Text style={st.delT}>{t.del}</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                })}
              </View>
            )}
          </ScrollView>
        </View>

        <View style={[st.nav, isHome && st.navHome]}>
          {[
            ["home", t.h, "home", 0],
            ["recipes", t.allRec, "book-open", 0],
            ["favorites", t.r, "heart", 0],
            ["search", t.s, "search", 0],
            ["cart", t.c, "shopping-cart", cart.filter((item) => !item.bought).length],
            ["links", t.l, "link-2", links.length]
          ].map(([k, lb, icon, badge]) => (
            <TouchableOpacity
              key={k}
              style={st.navB}
              onPress={() => {
                if (k === "recipes" || k === "search") {
                  setSec("");
                  setCat("");
                }
                setTab(k);
              }}
            >
              <View style={st.navIconWrap}>
                <Feather name={icon} size={19} color={tab === k ? C.forest : C.muted} />
                {badge > 0 && (
                  <View style={st.navBadge}>
                    <Text style={st.navBadgeT}>{formatMilestoneCount(badge)}</Text>
                  </View>
                )}
              </View>
              <Text style={[st.navT, tab === k && st.navOn]} numberOfLines={1}>{lb}</Text>
              {tab === k && <View style={st.navDot} />}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <Modal visible={langModal} transparent animationType="fade" onRequestClose={() => setLangModal(false)}>
        <TouchableOpacity style={st.mBgCenter} activeOpacity={1} onPress={() => setLangModal(false)}>
          <TouchableOpacity style={st.langCard} activeOpacity={1} onPress={() => {}}>
            <Text style={st.title}>{t.langPickTitle}</Text>
            <View style={st.langList}>
              {LANGS.map((code) => {
                const selected = lang === code;
                return (
                  <TouchableOpacity
                    key={code}
                    style={[st.langRowItem, selected && st.langRowItemOn]}
                    onPress={() => {
                      setLang(code);
                      setLangModal(false);
                    }}
                  >
                    <Text style={[st.langRowCode, selected && st.langRowTextOn]}>{code}</Text>
                    <Text style={[st.langRowName, selected && st.langRowTextOn]}>{LANG_NAMES[code]}</Text>
                    {selected && <Feather name="check" size={16} color={C.white} />}
                  </TouchableOpacity>
                );
              })}
            </View>
            <TouchableOpacity style={st.chip} onPress={() => setLangModal(false)}>
              <Text style={st.chipT}>{t.cancel}</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      <Modal visible={Boolean(pendingDel)} transparent animationType="fade" onRequestClose={() => setPendingDel(null)}>
        <View style={st.mBg}>
          <View style={st.mCard}>
            <Text style={st.title}>{t.confirmDelTitle}</Text>
            <Text style={st.sub}>{pendingDel ? t.confirmDelAsk(pendingDel.name) : ""}</Text>
            <View style={st.confirmRow}>
              <TouchableOpacity style={st.chip} onPress={() => setPendingDel(null)}>
                <Text style={st.chipT}>{t.cancel}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={st.del} onPress={confirmDelete}>
                <Text style={st.delT}>{t.del}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={hModal} transparent animationType="slide" onRequestClose={() => setHModal(false)}>
        <View style={st.mBg}>
          <View style={st.mCard}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={st.helperHead}>
                <MaterialCommunityIcons name="scale-balance" size={20} color={C.forest} />
                <Text style={st.title}>{t.helperTitle}</Text>
              </View>
              <Text style={st.sub}>{t.helperHint}</Text>

              <View style={st.wrap}>
                {[
                  ["freshToDry", t.mFreshToDry],
                  ["dryToFresh", t.mDryToFresh],
                  ["flourCup", t.mFlourCup],
                  ["sugarTbsp", t.mSugarTbsp],
                  ["oilTbsp", t.mOilTbsp]
                ].map(([modeKey, labelText]) => (
                  <TouchableOpacity
                    key={modeKey}
                    style={[st.chip, calcMode === modeKey && st.chipOn]}
                    onPress={() => setCalcMode(modeKey)}
                  >
                    <Text style={st.chipT}>{labelText}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TextInput
                style={st.inp}
                value={calcVal}
                onChangeText={setCalcVal}
                placeholder={t.enterNum}
                placeholderTextColor={C.muted}
                keyboardType="decimal-pad"
              />

              <View style={st.calcBox}>
                <Text style={st.calcResult}>{calcOutputText()}</Text>
              </View>

              <TouchableOpacity style={st.chip} onPress={() => setHModal(false)}>
                <Text style={st.chipT}>{t.close}</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal visible={Boolean(active)} transparent animationType="slide" onRequestClose={() => setOpenId(null)}>
        <View style={st.mBg}>
          <View style={st.mCard}>
            {active && (
              <ScrollView>
                <Text style={st.title}>{tr(active.title)}</Text>
                {!!mediaUri(active.media) && (
                  <Image source={{ uri: mediaUri(active.media) }} style={st.img} resizeMode="cover" />
                )}
                {normalizeIngs(active.ings).map((x, i) => (
                  <Text key={i} style={st.line}>• {tr(x)}</Text>
                ))}
                <View style={st.between}>
                  <TouchableOpacity style={st.btn} onPress={() => addCart(active)}>
                    <Text style={st.btnT}>{t.toCart}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={st.chip} onPress={() => startEditRecipe(active)}>
                    <Text style={st.chipT}>{t.editRecipe}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={st.chip}
                    onPress={() => translateRecipeNow(active)}
                    disabled={translatingRecipe}
                  >
                    <Text style={st.chipT}>
                      {translatingRecipe
                        ? `${t.translating} ${trProgress}`
                        : trProgress
                          ? `${t.translateNow} (${trProgress})`
                          : t.translateNow}
                    </Text>
                  </TouchableOpacity>
                </View>
                {!!recipeOpenUrl(active) && (
                  <TouchableOpacity style={st.chip} onPress={() => Linking.openURL(recipeOpenUrl(active))}>
                    <Text style={st.chipT}>{t.open}</Text>
                  </TouchableOpacity>
                )}
                {!!active.steps && <Text style={st.line}>{tr(active.steps)}</Text>}
                <TouchableOpacity style={st.chip} onPress={() => setOpenId(null)}>
                  <Text style={st.chipT}>{t.close}</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      <Modal
        visible={rModal}
        transparent
        animationType="slide"
        onRequestClose={() => {
          resetRecipeForm();
          setRModal(false);
        }}
      >
        <View style={st.mBg}>
          <View style={st.mCard}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <Text style={st.title}>
                {editingRecipeId ? t.editRecipe : movingLinkId ? t.moveToRec : t.addR}
              </Text>
              <TextInput style={st.inp} value={title} onChangeText={setTitle} placeholder={t.phTitle} placeholderTextColor={C.muted} />
              <TextInput style={st.inp} value={media} onChangeText={setMedia} placeholder={t.phMedia} placeholderTextColor={C.muted} />
              <View style={st.wrap}>
                <TouchableOpacity style={st.chip} onPress={handlePickPhoto}>
                  <Text style={st.chipT}>{t.pickPhoto}</Text>
                </TouchableOpacity>
                {!!media && (
                  <TouchableOpacity style={st.del} onPress={() => setMedia("")}>
                    <Text style={st.delT}>{t.clearPhoto}</Text>
                  </TouchableOpacity>
                )}
              </View>
              {!!mediaUri(media) && (
                <Image source={{ uri: mediaUri(media) }} style={st.img} resizeMode="cover" />
              )}
              <TextInput style={st.inp} value={sourceUrl} onChangeText={setSourceUrl} placeholder={t.phSource} placeholderTextColor={C.muted} />
              <View style={st.wrap}>
                {!movingLinkId && (
                  <TouchableOpacity style={[st.chip, rFav && st.chipOn]} onPress={() => setRFav((p) => !p)}>
                    <Text style={st.chipT}>{rFav ? t.inFav : t.toFav}</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity style={[st.chip, rVer && st.chipOn]} onPress={() => setRVer((p) => !p)}>
                  <Text style={st.chipT}>{rVer ? "✓ " + t.verMark : t.verMark}</Text>
                </TouchableOpacity>
              </View>
              <View style={st.wrap}>
                {SECS.map((s) => {
                  const activeSec = formSecs.includes(s);
                  return (
                    <TouchableOpacity
                      key={s}
                      style={[st.chip, activeSec && st.chipOn]}
                      onPress={() =>
                        setFormSecs((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]))
                      }
                    >
                      <Text style={st.chipT}>{activeSec ? "✓ " : ""}{t.secs[s]}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              <View style={st.wrap}>
                {CATS.map((c) => {
                  const activeCat = formCats.includes(c);
                  return (
                    <TouchableOpacity
                      key={c}
                      style={[st.chip, activeCat && st.chipOn]}
                      onPress={() =>
                        setFormCats((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]))
                      }
                    >
                      <Text style={st.chipT}>{activeCat ? "✓ " : ""}{t.cats[c]}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              <TextInput style={st.inp} value={ings} onChangeText={setIngs} placeholder={t.phIngs} placeholderTextColor={C.muted} multiline />
              <TextInput style={st.inp} value={steps} onChangeText={setSteps} placeholder={t.phSteps} placeholderTextColor={C.muted} multiline />
              <TouchableOpacity style={st.btn} onPress={saveRecipe}>
                <Text style={st.btnT}>{t.save}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={st.chip}
                onPress={() => {
                  resetRecipeForm();
                  setRModal(false);
                }}
              >
                <Text style={st.chipT}>{t.cancel}</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal visible={lModal} transparent animationType="slide" onRequestClose={() => setLModal(false)}>
        <View style={st.mBg}>
          <View style={st.mCard}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <Text style={st.title}>{t.addL}</Text>
              <TextInput style={st.inp} value={lTitle} onChangeText={setLTitle} placeholder={t.phTitle} placeholderTextColor={C.muted} />
              <TextInput style={st.inp} value={lUrl} onChangeText={setLUrl} placeholder={t.phUrl} placeholderTextColor={C.muted} />
              <TextInput style={st.inp} value={lIngs} onChangeText={setLIngs} placeholder={t.phIngs} placeholderTextColor={C.muted} multiline />
              <TextInput style={st.inp} value={lNote} onChangeText={setLNote} placeholder={t.phNote} placeholderTextColor={C.muted} multiline />
              <TouchableOpacity style={st.btn} onPress={saveLink}>
                <Text style={st.btnT}>{t.save}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={st.chip} onPress={() => setLModal(false)}>
                <Text style={st.chipT}>{t.cancel}</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  screenRoot: { flex: 1, backgroundColor: C.bg },
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 10, paddingVertical: 10, borderBottomWidth: 1, borderColor: C.border, backgroundColor: C.card, gap: 8 },
  topHome: { backgroundColor: HOME_BG, borderColor: HOME_LINE },
  topLeft: { flexDirection: "row", alignItems: "center", gap: 6, flexShrink: 1 },
  scaleBtn: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: C.cream, borderWidth: 1, borderColor: C.border, borderRadius: 99, paddingHorizontal: 9, paddingVertical: 6 },
  scaleBtnHome: { backgroundColor: C.peachCard, borderColor: HOME_LINE },
  scaleT: { fontSize: 11, fontWeight: "700", color: C.forest },
  verTopBtn: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: C.cream, borderWidth: 1, borderColor: C.border, borderRadius: 99, paddingHorizontal: 9, paddingVertical: 6 },
  verTopBtnOn: { backgroundColor: C.forest, borderColor: C.forest },
  verTopT: { fontSize: 11, fontWeight: "700", color: C.forest },
  verTopTon: { color: C.white },
  langPickBtn: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: C.cream, borderWidth: 1, borderColor: C.border, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 6 },
  langPickT: { fontSize: 12, fontWeight: "800", color: C.forest },
  verTitleBlock: { flex: 1 },
  h2: { fontSize: 18, fontWeight: "700", color: C.forest },
  sub: { fontSize: 14, color: C.muted, marginVertical: 4, lineHeight: 20 },
  ingList: { marginTop: 4, marginBottom: 6, gap: 2 },
  ingLine: { fontSize: 14, color: C.muted, lineHeight: 20 },
  between: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 8, marginBottom: 8 },
  dangerRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 6, paddingTop: 8, borderTopWidth: 1, borderColor: C.cream },
  confirmRow: { flexDirection: "row", justifyContent: "flex-end", alignItems: "center", gap: 10, marginTop: 12 },
  secHead: { flexDirection: "row", alignItems: "center", gap: 5, marginBottom: 8, marginTop: 2 },
  lbl: { fontSize: 11, fontWeight: "700", color: C.muted, textTransform: "uppercase", letterSpacing: 0.8 },
  scrollOverlay: { flex: 1, backgroundColor: "transparent" },
  homeSplit: { flexDirection: "row", alignItems: "stretch", gap: 10 },
  sideCol: {
    flex: 1,
    backgroundColor: C.cream,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 18,
    padding: 9,
    justifyContent: "space-between",
    shadowColor: C.ink,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4
  },
  mainCol: { flex: 1.55, gap: 10, justifyContent: "space-between" },
  sideList: { flex: 1, justifyContent: "space-between", gap: 6 },
  sideTile: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    paddingVertical: 7,
    paddingHorizontal: 8,
    shadowColor: C.ink,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2
  },
  sideIconBadge: {
    width: 28,
    height: 28,
    borderRadius: 10,
    backgroundColor: C.bg,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center"
  },
  sideTileT: { flex: 1, fontSize: 11, fontWeight: "700", color: C.ink, lineHeight: 14 },
  heroFrameOuter: {
    width: "100%",
    borderRadius: 23,
    padding: 3,
    backgroundColor: C.peachCard,
    borderWidth: 1.5,
    borderColor: C.pMain,
    shadowColor: C.ink,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 10,
    elevation: 6
  },
  centerArtBox: {
    width: "100%",
    height: 254,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: C.peachBorder,
    backgroundColor: HOME_BG,
    alignItems: "center",
    justifyContent: "center"
  },
  centerArtImg: { width: "100%", height: "100%", borderRadius: 20 },
  centerArtFallback: { alignItems: "center", justifyContent: "center", padding: 14, gap: 6 },
  centerArtTitle: { fontSize: 14, fontWeight: "700", color: C.forest, textAlign: "center" },
  centerArtHint: { fontSize: 11, color: C.muted, textAlign: "center" },
  peachZone: {
    backgroundColor: C.peachSoft,
    borderWidth: 1,
    borderColor: C.peachBorder,
    borderRadius: 20,
    padding: 9,
    shadowColor: C.ink,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4
  },
  grid2: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 8 },
  tile2: {
    width: "48.3%",
    backgroundColor: C.peachCard,
    borderWidth: 1,
    borderColor: C.peachBorder,
    borderRadius: 16,
    paddingTop: 11,
    paddingBottom: 10,
    paddingHorizontal: 5,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: C.ink,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.11,
    shadowRadius: 5,
    elevation: 3
  },
  tileOn: { backgroundColor: C.cream, borderColor: C.forest },
  iconBadge: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: C.peachSoft,
    borderWidth: 1,
    borderColor: C.peachBorder,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
    shadowColor: C.ink,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2
  },
  glyphRow: { flexDirection: "row", alignItems: "center", justifyContent: "center" },
  glyphOverlap: { marginLeft: -4, marginTop: 4 },
  tileT: { fontSize: 12, fontWeight: "700", color: C.ink, textAlign: "center", lineHeight: 15 },
  wrap: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 14 },
  toast: { backgroundColor: C.forest, padding: 8 },
  toastT: { color: C.white, textAlign: "center", fontSize: 14, fontWeight: "700" },
  body: { flex: 1 },
  bodyContent: { padding: 12, paddingBottom: 28 },
  card: { backgroundColor: C.card, borderWidth: 1, borderColor: C.border, borderRadius: 16, padding: 14, marginBottom: 10 },
  metaRow: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8, marginTop: 8, marginBottom: 4 },
  metaText: { flex: 1, minWidth: 140, fontSize: 12, fontWeight: "700", color: C.forest },
  metaEditBtn: { backgroundColor: C.cream, borderWidth: 1, borderColor: C.border, borderRadius: 99, paddingHorizontal: 12, paddingVertical: 5 },
  metaEditT: { fontSize: 12, fontWeight: "700", color: C.forest },
  img: { width: "100%", height: 165, borderRadius: 12, marginBottom: 10 },
  title: { fontSize: 18, fontWeight: "700", color: C.forest },
  helperHead: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 4 },
  calcBox: { backgroundColor: C.card, borderWidth: 1, borderColor: C.border, borderRadius: 14, padding: 14, marginBottom: 12 },
  calcResult: { fontSize: 16, fontWeight: "700", color: C.forest, lineHeight: 22 },
  noteBox: { marginTop: 8, marginBottom: 4 },
  expandBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: C.cream,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9
  },
  expandT: { fontSize: 13, fontWeight: "700", color: C.forest },
  line: { fontSize: 15, color: C.ink, marginVertical: 4, lineHeight: 22 },
  chip: { backgroundColor: C.card, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 99, borderWidth: 1, borderColor: C.border },
  chipOn: { backgroundColor: C.pMain, borderColor: C.pMain },
  chipT: { fontSize: 13, fontWeight: "700", color: C.ink },
  btn: { backgroundColor: C.pMain, paddingHorizontal: 16, paddingVertical: 11, borderRadius: 99, alignItems: "center", marginVertical: 8 },
  btnT: { fontSize: 14, fontWeight: "800", color: C.ink },
  del: { backgroundColor: C.dSoft, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 99 },
  delT: { fontSize: 13, fontWeight: "700", color: C.dInk },
  inp: { backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 12, padding: 11, fontSize: 15, color: C.ink, marginBottom: 10 },
  nav: { flexDirection: "row", borderTopWidth: 1, borderColor: C.border, backgroundColor: C.card, paddingTop: 8, paddingBottom: 10 },
  navHome: { backgroundColor: HOME_BG, borderColor: HOME_LINE },
  navB: { flex: 1, alignItems: "center", paddingHorizontal: 1, gap: 3 },
  navIconWrap: { position: "relative", paddingHorizontal: 6 },
  navBadge: {
    position: "absolute",
    top: -5,
    right: -4,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 4,
    borderRadius: 99,
    backgroundColor: C.forest,
    alignItems: "center",
    justifyContent: "center"
  },
  navBadgeT: { color: C.white, fontSize: 9, fontWeight: "800" },
  navT: { fontSize: 10, fontWeight: "600", color: C.muted },
  navOn: { color: C.forest, fontWeight: "800" },
  navDot: { width: 20, height: 2.5, borderRadius: 99, backgroundColor: C.forest, marginTop: 2 },
  mBg: { flex: 1, backgroundColor: "rgba(36,51,38,0.45)", justifyContent: "flex-end" },
  mBgCenter: { flex: 1, backgroundColor: "rgba(36,51,38,0.45)", justifyContent: "center", padding: 18 },
  mCard: { backgroundColor: C.bg, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 16, maxHeight: "85%" },
  langCard: { backgroundColor: C.bg, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: C.border },
  langList: { gap: 8, marginTop: 12, marginBottom: 12 },
  langRowItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11
  },
  langRowItemOn: { backgroundColor: C.forest, borderColor: C.forest },
  langRowCode: { fontSize: 13, fontWeight: "800", color: C.forest },
  langRowName: { flex: 1, marginLeft: 12, fontSize: 15, fontWeight: "700", color: C.ink },
  langRowTextOn: { color: C.white },
  cartActions: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  cartAddRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 10 },
  cartAddInp: { flex: 1, marginBottom: 0 },
  cartAddBtn: { backgroundColor: C.pMain, paddingHorizontal: 14, paddingVertical: 12, borderRadius: 12 },
  cartItemRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 },
  cartItemBought: { opacity: 0.65, backgroundColor: C.cream },
  cartCheckBtn: { flex: 1, flexDirection: "row", alignItems: "center", gap: 10 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: C.forest,
    backgroundColor: C.white,
    alignItems: "center",
    justifyContent: "center"
  },
  checkboxOn: { backgroundColor: C.forest, borderColor: C.forest },
  cartItemText: { flex: 1 },
  cartTextBought: { textDecorationLine: "line-through", color: C.muted },
  cartRecipeTag: { fontSize: 12, color: C.muted, marginTop: 1 }
});
