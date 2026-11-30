
import os
import getpass
from datetime import datetime

VERSION = "1.0"

def show_help():
    print("""
========== PYTHON SHELL ==========
help      - Əmrləri göstərir
pwd       - Cari qovluğu göstərir
ls        - Faylları və qovluqları göstərir
cd        - Qovluğu dəyişir
mkdir     - Yeni qovluq yaradır
echo      - Mətn çap edir
whoami    - İstifadəçinin adını göstərir
date      - Tarix və saatı göstərir
version   - Proqramın versiyasını göstərir
clear     - Ekranı təmizləyir
exit      - Proqramdan çıxır
==================================
""")

def run_shell():
    print("Python Shell proqramına xoş gəlmisiniz!")
    print("Əmrləri görmək üçün help yazın.")

    while True:
        try:
            command = input("shell> ").strip()

            if not command:
                continue

            if command == "exit":
                print("Shell proqramı bağlandı.")
                break

            elif command == "help":
                show_help()

            elif command == "pwd":
                print(os.getcwd())

            elif command == "ls":
                items = os.listdir()
                if items:
                    for item in items:
                        print(item)
                else:
                    print("Qovluq boşdur.")

            elif command == "cd":
                print("İstifadə: cd qovluq_adı")

            elif command.startswith("cd "):
                folder = command[3:].strip().strip('"')
                try:
                    os.chdir(folder)
                    print("Qovluq dəyişdirildi:", os.getcwd())
                except FileNotFoundError:
                    print("Xəta: Qovluq tapılmadı.")
                except NotADirectoryError:
                    print("Xəta: Bu, qovluq deyil.")

            elif command.startswith("mkdir "):
                folder = command[6:].strip().strip('"')
                try:
                    os.mkdir(folder)
                    print("Yeni qovluq yaradıldı:", folder)
                except FileExistsError:
                    print("Bu qovluq artıq mövcuddur.")

            elif command.startswith("echo "):
                print(command[5:])

            elif command == "whoami":
                print(getpass.getuser())

            elif command == "date":
                print(datetime.now().strftime("%d.%m.%Y %H:%M:%S"))

            elif command == "version":
                print("Python Shell versiyası:", VERSION)

            elif command == "clear":
                os.system("cls" if os.name == "nt" else "clear")

            else:
                print("Naməlum əmr! help yazaraq əmrlərə baxın.")

        except KeyboardInterrupt:
            print("\nProqramdan çıxmaq üçün exit yazın.")
        except EOFError:
            print("\nShell proqramı bağlandı.")
            break

if __name__ == "__main__":
    run_shell()
