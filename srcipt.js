let n = +prompt("Nhập số lượng phần tử:");
let arr = [];

if (n < 0) {
    console.log("Số lượng phần tử không hợp lệ");
} else if (n === 0) {
    console.log("Không phải dãy số fibonacci");
} else {
    // Nhập mảng
    for (let i = 0; i < n; i++) {
        arr.push(+prompt(`Nhập phần tử thứ ${i + 1}:`));
    }

    // Nếu ít hơn 3 phần tử thì không xét Fibonacci
    if (n < 3) {
        console.log("Không phải dãy số fibonacci");
    } else {
        let isFibo = true;

        // Kiểm tra từ phần tử thứ 3
        for (let i = 2; i < arr.length; i++) {
            if (arr[i] !== arr[i - 1] + arr[i - 2]) {
                isFibo = false;
                break;
            }
        }

        if (isFibo) {
            console.log("Là dãy số fibonacci");
        } else {
            console.log("Không phải dãy số fibonacci");
        }
    }
}
