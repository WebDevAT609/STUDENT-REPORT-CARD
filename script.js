
        class Student {
            constructor(name, roll, marks) {
                this.name = name;
                this.roll = roll;
                this.marks = marks;
            }

            // calculate average marks
            getAverage() {
                let total = this.marks.reduce((acc, mark) => acc + mark, 0);
                return total / this.marks.length;
            }

            // Assign grade based on average
            getGrade() {
                let avg = this.getAverage();
                if (avg >= 90) return "A+";
                if (avg >= 80) return "A";
                if (avg >= 70) return "B";
                if (avg >= 60) return "C";
                if (avg >= 50) return "D";
                return "F";
            }

            printReport() {
                console.log(`Report Card`);
                document.querySelector('#stu-name').innerHTML = this.name;
                document.querySelector('#stu-roll').innerHTML = this.roll;
                document.querySelector('#stu-marks').innerHTML = this.marks;
                document.querySelector('#stu-avg').innerHTML = this.getAverage();
                document.querySelector('#stu-grade').innerHTML = this.getGrade();

            }

        }

        const stu1 = new Student("Atish Tigga", 20, [50, 80, 87, 66, 90])
        console.log(stu1)
        stu1.printReport()