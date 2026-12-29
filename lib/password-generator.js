const groups = {
  lowercase: "abcdefghijkmnopqrstuvwxyz",
  uppercase: "ABCDEFGHJKLMNPQRSTUVWXYZ",
  numbers: "23456789",
  symbols: "!@#$%^&*()-_=+[]{}:,.?",
};

function secureRandomByte() {
  const value = new Uint8Array(1);
  globalThis.crypto.getRandomValues(value);
  return value[0];
}

function randomIndex(maxExclusive, randomByte) {
  const limit = Math.floor(256 / maxExclusive) * maxExclusive;
  let value;
  do {
    value = randomByte();
    if (!Number.isInteger(value) || value < 0 || value > 255) {
      throw new RangeError("Random source must return a byte between 0 and 255");
    }
  } while (value >= limit);
  return value % maxExclusive;
}

export function generatePassword(
  {
    length = 20,
    lowercase = true,
    uppercase = true,
    numbers = true,
    symbols = true,
  } = {},
  randomByte = secureRandomByte,
) {
  if (!Number.isInteger(length) || length < 8 || length > 128) {
    throw new RangeError("Password length must be an integer between 8 and 128");
  }

  const selectedGroups = Object.entries({ lowercase, uppercase, numbers, symbols })
    .filter(([, enabled]) => enabled)
    .map(([name]) => groups[name]);

  if (selectedGroups.length === 0 || length < selectedGroups.length) {
    throw new RangeError("Select at least one character group and enough length");
  }

  const alphabet = selectedGroups.join("");
  const characters = selectedGroups.map((group) => group[randomIndex(group.length, randomByte)]);

  while (characters.length < length) {
    characters.push(alphabet[randomIndex(alphabet.length, randomByte)]);
  }

  for (let index = characters.length - 1; index > 0; index -= 1) {
    const swapIndex = randomIndex(index + 1, randomByte);
    [characters[index], characters[swapIndex]] = [characters[swapIndex], characters[index]];
  }

  return characters.join("");
}
