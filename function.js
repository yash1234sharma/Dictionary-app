 async function searchWord(){
    let word = document.getElementById("word").value;
    let res =  await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    let data = await res.json();
    document.getElementById("result").innerText =
      data[0]?.meanings[0]?.definitions[0]?.definition || "❌ Not found";
  }
  