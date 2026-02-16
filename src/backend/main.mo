import Nat "mo:core/Nat";
import Char "mo:core/Char";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Array "mo:core/Array";

actor {
  type Name = {
    first : Text;
    middle : ?Text;
    last : Text;
  };

  module Name {
    public func compare(name1 : Name, name2 : Name) : Order.Order {
      switch (Text.compare(name1.first, name2.first)) {
        case (#equal) {
          switch (Text.compare(name1.last, name2.last)) {
            case (#equal) {
              compareOptionalText(name1.middle, name2.middle);
            };
            case (order) { order };
          };
        };
        case (order) { order };
      };
    };

    func compareOptionalText(text1 : ?Text, text2 : ?Text) : Order.Order {
      switch (text1, text2) {
        case (?t1, ?t2) { Text.compare(t1, t2) };
        case (?_, null) { #greater };
        case (null, ?_) { #less };
        case (null, null) { #equal };
      };
    };
  };

  type Reading = {
    name : Name;
    birthPath : Nat;
  };

  let readings = Map.empty<Name, Reading>();

  public shared ({ caller }) func addReading(name : Name, day : Nat, month : Nat, year : Nat) : async () {
    let nameSum = switch (name.middle) {
      case (null) { sumText([name.first, name.last]) };
      case (?middle) { sumText([name.first, middle, name.last]) };
    };

    let birthSum = sumDigits(day) + sumDigits(month) + sumDigits(year);
    let birthPath = reduceSum(birthSum);

    let reading = {
      name;
      birthPath;
    };
    readings.add(name, reading);
  };

  public query ({ caller }) func getReading(name : Name) : async Reading {
    switch (readings.get(name)) {
      case (null) { Runtime.trap("Reading does not exist") };
      case (?reading) { reading };
    };
  };

  public query ({ caller }) func getInterpretation(number : Nat) : async Text {
    if (number == 11 or number == 22 or number == 33) {
      return masterInterpretation(number);
    };

    if (number > 9) { Runtime.trap("No interpretation for this number.") };
    switch (number) {
      case 1 { "Leadership, independence, individuality." };
      case 2 { "Cooperation, diplomacy, harmony." };
      case 3 { "Creativity, self-expression, joy." };
      case 4 { "Stability, practicality, order." };
      case 5 { "Freedom, adaptability, change." };
      case 6 { "Responsibility, balance, nurturing." };
      case 7 { "Intuition, introspection, spirituality." };
      case 8 { "Ambition, power, material success." };
      case 9 { "Compassion, humanitarianism, completion." };
      case (_) { Runtime.trap("Interpretation not found for this number!") };
    };
  };

  public query ({ caller }) func getAllReadings() : async [Reading] {
    readings.values().toArray();
  };

  public query ({ caller }) func getNameSum(name : Name) : async Nat {
    switch (name.middle) {
      case (null) { sumText([name.first, name.last]) };
      case (?middle) { sumText([name.first, middle, name.last]) };
    };
  };

  public query ({ caller }) func reduceSumQuery(number : Nat) : async Nat {
    reduceSum(number);
  };

  public query ({ caller }) func sumDigitsQuery(number : Nat) : async Nat {
    sumDigits(number);
  };

  func sumText(texts : [Text]) : Nat {
    var sum = 0;
    texts.values().forEach(func(text) { sum += sumChars(text.chars()) });
    sum;
  };

  func sumChars(chars : Iter.Iter<Char>) : Nat {
    chars.foldLeft(
      0,
      func(acc, char) { acc + charValue(char) },
    );
  };

  func charValue(char : Char) : Nat {
    switch (char) {
      case ('A' or 'J' or 'S') { 1 };
      case ('B' or 'K' or 'T') { 2 };
      case ('C' or 'L' or 'U') { 3 };
      case ('D' or 'M' or 'V') { 4 };
      case ('E' or 'N' or 'W') { 5 };
      case ('F' or 'O' or 'X') { 6 };
      case ('G' or 'P' or 'Y') { 7 };
      case ('H' or 'Q' or 'Z') { 8 };
      case ('I' or 'R') { 9 };
      case (_) { 0 };
    };
  };

  func sumDigits(number : Nat) : Nat {
    var sum : Nat = 0;
    var num = number;
    while (num > 0) {
      sum += num % 10;
      num /= 10;
    };
    sum;
  };

  func reduceSum(number : Nat) : Nat {
    var sum : Nat = number;
    var sumLen = sumLenFromNat(sum);
    while (sum != 11 and sum != 22 and sum != 33 and sumLen > 1) {
      sum := sumDigits(sum);
      sumLen := sumLenFromNat(sum);
    };
    sum;
  };

  func sumLenFromNat(n : Nat) : Nat {
    var count = 0;
    var num = n;
    if (num == 0) {
      return 1;
    };
    while (num > 0) {
      count += 1;
      num /= 10;
    };
    count;
  };

  func masterInterpretation(number : Nat) : Text {
    switch (number) {
      case (11) { "Master Number 11: Spiritual illumination, intuition, inspiration." };
      case (22) { "Master Number 22: Master builder, manifestation, achievement." };
      case (33) { "Master Number 33: Compassion, humanitarian service, teaching." };
      case (_) { Runtime.trap("Number is not a master number!") };
    };
  };
};
