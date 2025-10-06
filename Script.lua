import random
import time

# Script de roba un brainrot con teleport a base
# Nombre: HENRY HUB

class BrainrotTeleport:
    def __init__(self):
        self.brainrot_count = 0
        self.base_location = (100, 200, 300)  # Coordenadas de tu base
        self.brainrot_items = [
            "Brainrot 1", "Brainrot 2", "Brainrot 3",
            "Brainrot 4", "Brainrot 5", "Brainrot 6"
        ]
        self.teleport_cooldown = 30  # Segundos entre teleports
        self.last_teleport = 0

    def steal_brainrot(self):
        """Roba un brainrot aleatorio"""
        if self.brainrot_count >= 10:
            print("¡Ya tienes suficientes brainrots!")
            return False

        brainrot = random.choice(self.brainrot_items)
        self.brainrot_count += 1
        print(f"¡Has robado un {brainrot}! Total: {self.brainrot_count}")
        return True

    def teleport_to_base(self):
        """Teletransporta a tu base si no estás en cooldown"""
        current_time = time.time()

        if current_time - self.last_teleport < self.teleport_cooldown:
            remaining = self.teleport_cooldown - (current_time - self.last_teleport)
            print(f"¡Teleport en cooldown! Espera {int(remaining)} segundos")
            return False

        print(f"¡Teletransportando a tu base en {self.base_location}!")
        self.last_teleport = current_time
        return True

    def show_status(self):
        """Muestra el estado actual"""
        print(f"\n--- HENRY HUB STATUS ---")
        print(f"Brainrots robados: {self.brainrot_count}")
        print(f"Base: {self.base_location}")
        print(f"Próximo teleport disponible: {self.teleport_cooldown} segundos")
        print("------------------------\n")

    def run(self):
        """Ejecuta el script principal"""
        print("¡Bienvenido al HENRY HUB!")
        print("Roba brainrots y teletransportate a tu base\n")

        while True:
            print("Opciones:")
            print("1. Robar brainrot")
            print("2. Teletransportarse a base")
            print("3. Ver estado")
            print("4. Salir")

            choice = input("Elige una opción (1-4): ")

            if choice == "1":
                self.steal_brainrot()
            elif choice == "2":
                self.teleport_to_base()
            elif choice == "3":
                self.show_status()
            elif choice == "4":
                print("¡Hasta luego, Henry!")
                break
            else:
                print("Opción inválida. Inténtalo de nuevo.")

            # Pequeña pausa para mejor experiencia
            time.sleep(0.5)

# Ejecutar el script
if __name__ == "__main__":
    heny_hub = BrainrotTeleport()
    heny_hub.run()
