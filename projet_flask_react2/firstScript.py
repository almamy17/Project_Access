# from app import current_app, db
# from model import db,migrate,Authentification,Administrateur  # Importez votre modèle User
# from werkzeug.security import generate_password_hash
# app = current_app()
# #Configuration bd
# app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://postgres:20255@localhost/systemeHabilitation2'
# db.init_app(app)
# migrate.init_app(app, db)
# with app.app_context():
#     # Créez de l' administrateur initial initial
#     initial_auth=Authentification('MZBY3690', generate_password_hash("Admin/2023"))
#     db.session.add(initial_auth)
#     db.session.commit()
#     initial_admin = Administrateur(id_login=initial_auth.id_login,nom="Administrateur",prenom="Racine",telephone="0707070707",email="admin@accesscheck.com")
#     db.session.add(initial_admin)
#     db.session.commit()
#     print("Administrateur initial créé avec succès!")

from app import app, db, migrate
from model import Authentification, Administrateur
from werkzeug.security import generate_password_hash

with app.app_context():

    # Création authentification
    initial_auth = Authentification(
        'MZBY3690',
        generate_password_hash("Admin/2023")
    )

    db.session.add(initial_auth)
    db.session.commit()

    # Création administrateur
    initial_admin = Administrateur(
        id_login=initial_auth.id_login,
        nom="Administrateur",
        prenom="Racine",
        telephone="0707070707",
        email="admin@accesscheck.com"
    )

    db.session.add(initial_admin)
    db.session.commit()

    print("Administrateur initial créé avec succès !")
