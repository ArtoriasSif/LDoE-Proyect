// Data proporcionada
const data = [
  //Armas de fogo
  { Item: "HK", Preço: 50000 },
  { Item: "Escudo", Preço: 22000 },
  { Item: "Escudo mod", Preço: 50000 },
  { Item: "Rifle", Preço: 26000 },
  { Item: "Rifle mod", Preço: 42350 },
  { Item: "Mp5", Preço: 30000 },
  { Item: "Mp5 mod", Preço: 38000 },
  { Item: "Espingarda", Preço: 17000 },
  { Item: "Espingarda mod", Preço: 23000 },
  { Item: "Revólver", Preço: 6225 },
  { Item: "Revólver mod", Preço: 7950 },

  // Sets
  { Item: "Capacete Abatedor", Preço: 2500 },
  { Item: "Jaqueta Abatedor", Preço: 2500 },
  { Item: "Calca Abatedor", Preço: 2500 },
  { Item: "Bota Abatedor", Preço: 2500 },
  { Item: "Capacete Combate", Preço: 9100 },
  { Item: "Jaqueta Combate", Preço: 8500 },
  { Item: "Calca Combate", Preço: 8500 },
  { Item: "Bota Combate", Preço: 8500 },

  // Armas  Branca
  { Item: "Alabarda", Preço: 10000 },
  { Item: "Machado de Batalha", Preço: 7500 },
  { Item: "Balestra", Preço: 1200 },
  { Item: "Balestra de Caça", Preço: 9300 },
  { Item: "katana", Preço: 3700 },
  { Item: "Macuahuitl", Preço: 3700 },
  { Item: "Racha Cuca", Preço: 3250 },

  // Objetos
  { Item: "Fita Adesiva", Preço: 25 },
  { Item: "Boracha Basica", Preço: 25 },
  { Item: "Cola Adesiva", Preço: 25 },
  { Item: "Plástico", Preço: 1500 },
  { Item: "Parafuso", Preço: 500 },
  { Item: "USB", Preço: 3000 },
  { Item: "Chave Inglesa", Preço: 2000 },
  { Item: "Lente", Preço: 2000 },
  { Item: "Pilha", Preço: 500 },
  { Item: "Cigarro", Preço: 500 },
  { Item: "Relógio", Preço: 500 },
  { Item: "Lanterna", Preço: 500 },
  { Item: "Câmera", Preço: 500 },
  { Item: "Celular", Preço: 500 },
  { Item: "Filtro", Preço: 750 },
  { Item: "Sucata", Preço: 750 },

  // Itens básicos
  { Item: "Corda", Preço: 10 },
  { Item: "Fibra", Preço: 10 },

  // Matérias-primas
  { Item: "Tora Pinho", Preço: 26 },
  { Item: "Minerio Ferro", Preço: 26 },
  { Item: "Tora Carvalho", Preço: 172 },
  { Item: "Fibra", Preço: 10 },
  { Item: "Corda", Preço: 10 },

  // Fabricados baixo recurso
  { Item: "Barra de ferro", Preço: 57 },
  { Item: "Prego", Preço: 78 },

  // Fabricados meio recurso
  { Item: "Vidro", Preço: 750 },
  { Item: "Barra Alumínio", Preço: 750 },
  { Item: "Fio Alumínio", Preço: 750 },
  { Item: "Coronha", Preço: 790 },
  { Item: "Placa Alumínio", Preço: 500 },

  // Fabricados alto recurso
  { Item: "Borrachão", Preço: 5000 },
  { Item: "Ácido", Preço: 5000 },
  { Item: "Salitre", Preço: 7400 },
  { Item: "Iodo", Preço: 2000 },

  // Consumiveis
  { Item: "Carne assada", Preço: 30 },
  { Item: "Comida", Preço: 30 },
  { Item: "Carne crua", Preço: 28 },
  { Item: "Atadura", Preço: 42 },
  { Item: "Atadura Azul", Preço: 250 },
  { Item: "MRE", Preço: 714 },
  { Item: "Antibiótico", Preço: 430 },
];

// Función para normalizar nombres (adaptada a JS)
function normalize(text) {
  text = text.toLowerCase();
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// Crear mapa de items para búsqueda rápida
const itemMap = new Map(data.map((item) => [normalize(item.Item), item]));

// Rellenar los selectores de items
function populateSelects() {
  const selects = document.querySelectorAll(".item-select");
  const sortedData = data.slice().sort((a, b) => a.Item.localeCompare(b.Item));
  const optionsHtml = sortedData
    .map(
      (item) => `<option value="${normalize(item.Item)}">${item.Item}</option>`
    )
    .join("");

  selects.forEach((select) => {
    select.innerHTML = optionsHtml;
  });
}

function addItem(containerId) {
  const container = document.getElementById(containerId);
  const newItemDiv = document.createElement("div");
  newItemDiv.classList.add("item-input");
  newItemDiv.innerHTML = `
        <select class="item-select"></select>
        <input type="number" class="quantity-input" value="${
          containerId === "input-items-container" ? "1" : "0"
        }" min="0">
        <button class="remove-btn">Eliminar</button>
    `;
  container.appendChild(newItemDiv);

  // Llenar solo el select recién creado
  const select = newItemDiv.querySelector(".item-select");
  const sortedData = data.slice().sort((a, b) => a.Item.localeCompare(b.Item));
  const optionsHtml = sortedData
    .map(
      (item) => `<option value="${normalize(item.Item)}">${item.Item}</option>`
    )
    .join("");
  select.innerHTML = optionsHtml;

  // Botón para quitar
  newItemDiv.querySelector(".remove-btn").addEventListener("click", () => {
    newItemDiv.remove();
  });
}

// Obtener los datos del formulario
function getItems(containerId) {
  const items = {};
  const itemInputs = document
    .getElementById(containerId)
    .querySelectorAll(".item-input");
  itemInputs.forEach((inputDiv) => {
    const select = inputDiv.querySelector(".item-select");
    const quantity = parseInt(
      inputDiv.querySelector(".quantity-input").value,
      10
    );
    const itemKey = select.value;
    if (itemKey && quantity > 0) {
      items[itemKey] = quantity;
    }
  });
  return items;
}

// Lógica principal de cálculo (adaptada de Python a JS)
function calculateTrade() {
  const inputItems = getItems("input-items-container");
  const outputItems = getItems("output-items-container");

  if (Object.keys(inputItems).length === 0) {
    displayError("Debes seleccionar al menos un ítem para dar.");
    return;
  }

  // Calcular valor total de entrada
  let totalValue = 0;
  for (const itemKey in inputItems) {
    const item = itemMap.get(itemKey);
    if (item) {
      totalValue += item.Preço * inputItems[itemKey];
    }
  }

  const results = [];
  let balance = totalValue;
  let totalOutputValue = 0;
  const zeroQuantityOutputs = {};
  let totalShortage = 0;

  // Procesar ítems con cantidad > 0
  for (const itemKey in outputItems) {
    const quantity = outputItems[itemKey];
    const item = itemMap.get(itemKey);
    if (!item) {
      displayError(`Item de salida no encontrado: ${itemKey}`);
      return;
    }

    if (quantity > 0) {
      const itemPrice = item.Preço;
      const requiredValue = itemPrice * quantity;
      totalOutputValue += requiredValue;

      if (balance >= requiredValue) {
        balance -= requiredValue;
        results.push({
          "Item salida": item.Item,
          "Cantidad pedida": quantity,
          "Valor salida": requiredValue,
          "Puede obtener": quantity,
        });
      } else {
        const shortage = requiredValue - balance;
        totalShortage += shortage;
        results.push({
          "Item salida": item.Item,
          "Cantidad pedida": quantity,
          "Valor salida": requiredValue,
          "Puede obtener": `❌ Falta ${shortage}`,
        });
        balance = 0;
      }
    } else {
      zeroQuantityOutputs[itemKey] = 0;
    }
  }

  // Distribuir el saldo restante a los ítems con cantidad 0
  if (Object.keys(zeroQuantityOutputs).length > 0 && balance > 0) {
    const zeroKeys = Object.keys(zeroQuantityOutputs);
    let i = 0;
    while (balance > 0) {
      const currentKey = zeroKeys[i % zeroKeys.length];
      const item = itemMap.get(currentKey);
      if (item && balance >= item.Preço) {
        zeroQuantityOutputs[currentKey]++;
        balance -= item.Preço;
        i++;
      } else {
        break;
      }
    }

    for (const key in zeroQuantityOutputs) {
      const item = itemMap.get(key);
      results.push({
        "Item salida": item.Item,
        "Cantidad pedida": 0,
        "Valor salida": item.Preço,
        "Puede obtener": zeroQuantityOutputs[key],
      });
    }
  }

  displayResults(results, totalValue, balance, totalOutputValue, totalShortage);
}

// Mostrar los resultados en una tabla
function displayResults(
  results,
  totalValue,
  finalBalance,
  totalOutputValue,
  totalShortage
) {
  const resultsPanel = document.getElementById("results-panel");
  const resultsContent = document.getElementById("results-content");
  resultsPanel.style.display = "block";

  if (results.length === 0 && totalValue > 0) {
    resultsContent.innerHTML = `<p style="text-align: center;">El valor total de tu trueque es: ${totalValue}. No has seleccionado ítems para recibir.</p>`;
    return;
  }

  let tableHtml = `
        <p><strong>Valor Total de los Items a Dar:</strong> ${totalValue}</p>
        <table>
            <thead>
                <tr>
                    <th>Ítem a Recibir</th>
                    <th>Cantidad Pedida</th>
                    <th>Valor Total</th>
                    <th>Cantidad Obtenida</th>
                </tr>
            </thead>
            <tbody>
    `;

  results.forEach((row) => {
    tableHtml += `
            <tr>
                <td>${row["Item salida"]}</td>
                <td>${row["Cantidad pedida"]}</td>
                <td>${row["Valor salida"]}</td>
                <td>${row["Puede obtener"]}</td>
            </tr>
        `;
  });

  tableHtml += `
        <tr class="total-row">
            <td colspan="2">TOTAL</td>
            <td>${totalOutputValue}</td>
            <td>-</td>
        </tr>
        <tr class="total-row">
            <td colspan="3">SALDO RESTANTE</td>
            <td>${finalBalance}</td>
        </tr>
    `;

  if (totalShortage > 0) {
    tableHtml += `
            <tr class="total-row">
                <td colspan="3">FALTA ACUMULADA</td>
                <td>${totalShortage}</td>
            </tr>
        `;
  }

  tableHtml += `</tbody></table>`;
  resultsContent.innerHTML = tableHtml;
}

// Mostrar un mensaje de error
function displayError(message) {
  const resultsPanel = document.getElementById("results-panel");
  const resultsContent = document.getElementById("results-content");
  resultsPanel.style.display = "block";
  resultsContent.innerHTML = `<p class="error-message">${message}</p>`;
}

// Event Listeners
document
  .getElementById("calculate-btn")
  .addEventListener("click", calculateTrade);
document.querySelectorAll(".remove-btn").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.target.closest(".item-input").remove();
  });
});

// Inicializar la aplicación
populateSelects();
