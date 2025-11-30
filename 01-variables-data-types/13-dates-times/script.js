let d;

d = new Date();

d = d.toString();

d = new Date('2021-06-25 12:30:00');
d = new Date('June 25, 2021 12:30:00');
d = new Date('2021-06-25T12:30:00');
d = new Date('June 25, 2021T12:30:00');
d = new Date('2024-07-20T11:30:00');

d = Date.now();

d = new Date(2021, 5, 25, 12, 30, 0);

d = d.getDate();

console.log(d)