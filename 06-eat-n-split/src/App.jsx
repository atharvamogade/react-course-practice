import { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

function Button({ children, handleClick }) {
  return (
    <button className="button" onClick={handleClick}>
      {children}
    </button>
  );
}

export default function App() {
  const [friends, setFriends] = useState(initialFriends);
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);

  function handleAddFriend(friend) {
    setFriends((friends) => [...friends, friend]);
    setIsAddFormOpen(false);
  }

  function handleSelection(friend) {
    setSelectedFriend((cur) => (cur?.id === friend.id ? null : friend));
    setIsAddFormOpen(false);
  }

  function handleSplitBill(value) {
    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend,
      ),
    );
    setSelectedFriend((selectedFriend) => {
      return { ...selectedFriend, balance: selectedFriend.balance + value };
    });
  }

  return (
    <div className="app">
      <div className="sidebar">
        <FriendsList
          friends={friends}
          onSelectClick={handleSelection}
          selectedFriend={selectedFriend}
        />
        {isAddFormOpen && <FormAddFriend handleAddFriend={handleAddFriend} />}
        <Button handleClick={() => setIsAddFormOpen((isOpen) => !isOpen)}>
          {isAddFormOpen ? "Close" : "Add friend"}
        </Button>
      </div>
      {selectedFriend && (
        <FormSplitBill friend={selectedFriend} onSplitBill={handleSplitBill} />
      )}
    </div>
  );
}

function FriendsList({ friends, onSelectClick, selectedFriend }) {
  return (
    <ul>
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          onSelectClick={onSelectClick}
          selectedFriend={selectedFriend}
        />
      ))}
    </ul>
  );
}

function Friend({ friend, onSelectClick, selectedFriend }) {
  const isSelected = selectedFriend?.id === friend.id;
  let balanceStatus = { text: `You and ${friend.name} are even` };

  if (friend.balance < 0) {
    balanceStatus = {
      className: "red",
      text: `You owe ${friend.name} $${Math.abs(friend.balance)}`,
    };
  } else if (friend.balance > 0) {
    balanceStatus = {
      className: "green",
      text: `${friend.name} owes you $${friend.balance}`,
    };
  }

  return (
    <li className={isSelected ? "selected" : ""}>
      <img src={friend.image} />
      <h3>{friend.name}</h3>
      <p className={balanceStatus.className}>{balanceStatus.text}</p>
      <Button handleClick={() => onSelectClick(friend)}>
        {isSelected ? "Close" : "Select"}
      </Button>
    </li>
  );
}

function FormAddFriend({ handleAddFriend }) {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("https://i.pravatar.cc/48");

  function handleSubmit(event) {
    event.preventDefault();

    const id = crypto.randomUUID();
    const newFriend = {
      name,
      balance: 0,
      id,
      url: `${url}?u=${id}`,
    };

    handleAddFriend(newFriend);

    setName("");
    setUrl("https://i.pravatar.cc/48");
  }

  return (
    <form className="form-add-friend" onSubmit={handleSubmit}>
      <label>👫Friend name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <label>🌆Image URL</label>
      <input type="text" value={url} onChange={(e) => setUrl(e.target.value)} />

      <Button>Add</Button>
    </form>
  );
}

function FormSplitBill({ friend, onSplitBill }) {
  const [bill, setBill] = useState("");
  const [userExpense, setUserExpense] = useState("");
  const friendExpense = bill ? bill - userExpense : "";
  const [paidByWho, setPaidByWho] = useState("user");

  function handleSubmit(event) {
    event.preventDefault();
    onSplitBill(paidByWho === "user" ? friendExpense : -userExpense);

    setBill("");
    setUserExpense("");
    setPaidByWho("user");
  }

  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>Split bill with {friend.name}</h2>

      <label>💰Bill value</label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />
      <label>🧍‍♂️Your expense</label>
      <input
        type="text"
        value={userExpense}
        onChange={(e) =>
          setUserExpense(
            Number(e.target.value) > bill
              ? userExpense
              : Number(e.target.value),
          )
        }
      />
      <label>👫{friend.name}'s expense</label>
      <input type="text" value={friendExpense} disabled />
      <label>👫Who is paying the bill</label>
      <select value={paidByWho} onChange={(e) => setPaidByWho(e.target.value)}>
        <option value="user">You</option>
        <option value="friend">{friend.name}</option>
      </select>
      <Button>Split bill</Button>
    </form>
  );
}
