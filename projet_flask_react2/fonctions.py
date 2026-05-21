import random
import string


def generate_username():
    letters = string.ascii_uppercase
    digits = string.digits

    username_letters = ''.join(random.choice(letters) for i in range(4))
    username_digits = ''.join(random.choice(digits) for i in range(4))

    username = f'{username_letters}{username_digits}'
    return username

def generate_password():
    characters = string.ascii_letters + string.digits + string.punctuation

    while True:
        password = ''.join(random.choice(characters) for i in range(8))
        if any(c.isupper() for c in password) and any(c.isdigit() for c in password) and any(c in string.punctuation for c in password):
            return password

