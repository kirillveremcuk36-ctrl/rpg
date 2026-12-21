"use strict";

// Game settings.
const gameTitle = "Steve and the Ender Dragon";
const maximumRounds = 15;
const foodHealing = 15;

// Player data for a new game.
function createPlayer() {
    return {
        name: "Steve",
        health: 100,
        maxHealth: 100,
        attack: 18,
        defense: 3,
        level: 1,
        experience: 0,
        gold: 30,
        food: 3,
        potions: 2,
        attackBonus: 0,
        inventory: [
            "Diamond sword",
            "Shield",
            "Cooked lamb",
            "Golden apple",
            "Strength potion",
            "Eyes of Ender"
        ]
    };
}

// Dragon data for a new game.
function createDragon() {
    return {
        name: "Ender Dragon",
        health: 150,
        maxHealth: 150,
        attack: 12,
        defense: 2,
        reward: 200
    };
}

let player = createPlayer();
let dragon = createDragon();
let gameStarted = false;
let gameWon = false;
let roundNumber = 0;

// Print a heading.
function showHeading(text) {
    console.log("");
    console.log("==============================");
    console.log(text);
    console.log("==============================");
}

// Print a game message.
function showMessage(text) {
    console.log("[RPG] " + text);
}

// Get a random whole number.
function randomNumber(minimum, maximum) {
    let range = maximum - minimum + 1;
    return Math.floor(Math.random() * range) + minimum;
}

// Show the player's statistics.
function showStatus() {
    showHeading("PLAYER STATUS");
    console.log("Name: " + player.name);
    console.log("Health: " + player.health + "/" + player.maxHealth);
    console.log("Attack: " + player.attack);
    console.log("Level: " + player.level);
    console.log("Experience: " + player.experience);
    console.log("Gold: " + player.gold);
    console.log("Food: " + player.food);
    console.log("Potions: " + player.potions);
}

// Show every item in the inventory.
function showInventory() {
    showHeading("INVENTORY");
    let index = 0;

    while (index < player.inventory.length) {
        console.log((index + 1) + ". " + player.inventory[index]);
        index = index + 1;
    }

    console.log("Cooked lamb: " + player.food);
    console.log("Strength potions: " + player.potions);
}

// Add an item to the inventory.
function addItem(itemName) {
    player.inventory.push(itemName);
    showMessage(itemName + " was added to your inventory.");
}

// Restore some of the player's health.
function healPlayer(amount) {
    let oldHealth = player.health;
    player.health = player.health + amount;

    if (player.health > player.maxHealth) {
        player.health = player.maxHealth;
    }

    return player.health - oldHealth;
}

// Eat food during a battle.
function eatFood() {
    if (player.food <= 0) {
        showMessage("You have no food left.");
        return false;
    }

    if (player.health >= player.maxHealth) {
        showMessage("Your health is already full.");
        return false;
    }

    player.food = player.food - 1;
    let restoredHealth = healPlayer(foodHealing);
    showMessage("You restored " + restoredHealth + " health.");
    return true;
}

// Use a strength potion.
function drinkPotion() {
    if (player.potions <= 0) {
        showMessage("You have no strength potions left.");
        return false;
    }

    player.potions = player.potions - 1;
    player.attackBonus = 10;
    showMessage("Your next attack will be stronger.");
    return true;
}

// Use a potion or food when it is needed.
function preparePlayer() {
    if (player.health <= 40) {
        eatFood();
    }

    if (roundNumber === 1) {
        drinkPotion();
    }
}

// Show how much health a character has.
function showHealth(character) {
    console.log(character.name + " health: " +
        character.health + "/" + character.maxHealth);
}

// Calculate the player's damage.
function calculatePlayerDamage() {
    let damage = player.attack;
    damage = damage + 8;
    damage = damage + player.attackBonus;
    damage = damage + randomNumber(0, 5);
    damage = damage - dragon.defense;

    if (damage < 1) {
        damage = 1;
    }

    return damage;
}

// Calculate the dragon's damage.
function calculateDragonDamage() {
    let damage = dragon.attack;
    damage = damage + randomNumber(0, 4);
    damage = damage - player.defense;
    damage = damage - 3;

    if (damage < 1) {
        damage = 1;
    }

    return damage;
}

// Player attacks the dragon.
function playerAttack() {
    let damage = calculatePlayerDamage();
    dragon.health = dragon.health - damage;

    if (dragon.health < 0) {
        dragon.health = 0;
    }

    showMessage(player.name + " deals " + damage + " damage.");
    showHealth(dragon);
    player.attackBonus = 0;
}

// The dragon attacks the player.
function dragonAttack() {
    let damage = calculateDragonDamage();
    player.health = player.health - damage;

    if (player.health < 0) {
        player.health = 0;
    }

    showMessage(dragon.name + " deals " + damage + " damage.");
    showHealth(player);
}

// Give the player experience and gold.
function giveReward() {
    player.experience = player.experience + dragon.reward;
    player.gold = player.gold + 100;
    showMessage("You earned " + dragon.reward + " experience.");
    showMessage("You found 100 gold.");

    if (player.experience >= 200) {
        player.experience = player.experience - 200;
        player.level = player.level + 1;
        player.maxHealth = player.maxHealth + 10;
        player.health = player.maxHealth;
        showMessage("You reached level " + player.level + ".");
    }
}

// Print the result of the battle.
function showBattleResult() {
    showHeading("BATTLE RESULT");

    if (dragon.health === 0 && player.health > 0) {
        console.log("The Ender Dragon has been defeated!");
        gameWon = true;
        giveReward();
    } else if (player.health === 0) {
        console.log(player.name + " has been defeated.");
        gameWon = false;
    } else {
        console.log("The battle ended without a winner.");
        gameWon = false;
    }
}

// Fight until a character runs out of health.
function fightDragon() {
    if (player.health <= 0) {
        showMessage("Restore your health before fighting.");
        return false;
    }

    if (dragon.health <= 0) {
        showMessage("The dragon has already been defeated.");
        return true;
    }

    showHeading("THE BATTLE BEGINS");
    roundNumber = 0;

    while (player.health > 0 &&
        dragon.health > 0 &&
        roundNumber < maximumRounds) {

        roundNumber = roundNumber + 1;
        console.log("");
        console.log("ROUND " + roundNumber);
        preparePlayer();
        playerAttack();

        if (dragon.health > 0) {
            dragonAttack();
        }
    }

    showBattleResult();
    return gameWon;
}

// Enter the End and meet the dragon.
function enterTheEnd() {
    showHeading("THE END");
    showMessage(player.name + " has entered the Ender World.");
    showMessage("The Ender Dragon is waiting nearby.");
    return fightDragon();
}

// Complete the quest after winning.
function completeQuest() {
    if (gameWon === false) {
        showMessage("Defeat the dragon to complete the quest.");
        return false;
    }

    showHeading("QUEST COMPLETE");
    showMessage("You completed the dragon quest.");
    addItem("Dragon egg");
    return true;
}

// Buy food from the villager.
function buyFood() {
    let foodPrice = 10;

    if (player.gold < foodPrice) {
        showMessage("You do not have enough gold.");
        return false;
    }

    player.gold = player.gold - foodPrice;
    player.food = player.food + 1;
    showMessage("You bought one cooked lamb.");
    return true;
}

// Show commands that work in the browser console.
function showHelp() {
    showHeading("CONSOLE COMMANDS");
    console.log("window.rpg.status() - show player status");
    console.log("window.rpg.inventory() - show inventory");
    console.log("window.rpg.fight() - fight the dragon");
    console.log("window.rpg.food() - buy food");
    console.log("window.rpg.quest() - complete the quest");
    console.log("window.rpg.restart() - start again");
    console.log("window.rpg.help() - show these commands");
}

// Start the game.
function startGame() {
    if (gameStarted === true) {
        showMessage("The game has already started.");
        return false;
    }

    gameStarted = true;
    showHeading(gameTitle);
    console.log("Your goal is to defeat the Ender Dragon.");
    showStatus();
    showInventory();
    enterTheEnd();

    if (gameWon === true) {
        completeQuest();
    }

    showHeading("FINAL STATUS");
    showStatus();
    showInventory();
    showHelp();
    return gameWon;
}

// Start a new game with a fresh player and dragon.
function restartGame() {
    player = createPlayer();
    dragon = createDragon();
    gameStarted = false;
    gameWon = false;
    roundNumber = 0;
    return startGame();
}

// Make commands available in the browser console.
globalThis.rpg = {
    start: startGame,
    restart: restartGame,
    status: showStatus,
    inventory: showInventory,
    fight: fightDragon,
    food: buyFood,
    quest: completeQuest,
    help: showHelp
};

// Confirm that the JavaScript file has loaded.
showMessage("JavaScript loaded successfully.");
startGame();
