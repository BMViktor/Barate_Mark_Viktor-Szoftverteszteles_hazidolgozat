function insertionSort(a) {
    for (let i = 1; i < a.length; i++) {
        let j = i - 1;
        while (j >= 0 && a[j] > a[j + 1]) {
            let temp = a[j];
            a[j] = a[j + 1];
            a[j + 1] = temp;
            j = j - 1;
        }
    }
    return a;
}

function runSort() {
    const input = document.getElementById('inputArray').value;

    let arr = input
        .split(',')
        .map(x => x.trim())
        .filter(x => x !== '')
        .map(Number);

    document.getElementById('original').textContent = '[' + arr.join(', ') + ']';

    const sorted = insertionSort([...arr]);
    document.getElementById('sorted').textContent = '[' + sorted.join(', ') + ']';
}

function generateRandom() {
    // hány számot generáljon (5–10 között eltolja a tartományt)
    const count = Math.floor(Math.random() * 6) + 5;

    // generáljon számokat a megadott intervallumban
    let arr = [];
    for (let i = 0; i < count; i++) {
        arr.push(Math.floor(Math.random() * 101) - 100);
    }

    // beírja az input mezőbe
    document.getElementById('inputArray').value = arr.join(', ');

    // opcionálisan automatikusan ki is írhatja az eredetit
    document.getElementById('original').textContent = '[' + arr.join(', ') + ']';

}

