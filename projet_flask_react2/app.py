
from tempo import *
from dataframe import *
from flask import request,render_template,Flask,session,redirect,jsonify,current_app, flash,current_app
from flask_cors import CORS,cross_origin
from model import db,migrate,Administrateur,Authentification,Utilisateur,StrategieDeMdp,StrategieDEchantillonnage,Couche,Controle,Historique,PSR
from flask_jwt_extended import JWTManager, jwt_required, create_access_token, get_jwt_identity,get_jwt, unset_jwt_cookies,create_refresh_token,decode_token

from datetime import datetime
from werkzeug.security import generate_password_hash,check_password_hash
from werkzeug.utils import secure_filename
from itsdangerous import URLSafeTimedSerializer, SignatureExpired
from flask_mail import Mail, Message
from sqlalchemy import and_
from flask_login import LoginManager, UserMixin, login_user, login_required, logout_user, current_user
from datetime import  timedelta, timezone
from fonctions import *
import os
import shutil




app = Flask(__name__,template_folder='templates')
CORS(app,resources={"/":{"origins":"http://127.0.0.1:3000"}})
app.config['SECRET_KEY'] ='adn17'
serializer = URLSafeTimedSerializer(app.config['SECRET_KEY'])

#Configuration mail
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = 'almadoukoure@gmail.com'
app.config['MAIL_PASSWORD'] = 'rjdm haem oszq wuio'

app.config['IP_SERVER_BACK']="backend:5000"
app.config['IP_SERVER_FRONT']="frontend:3000"

# Définir le dossier de stockage pour les fichiers téléchargés
UPLOAD_FOLDER = os.path.abspath('uploads')
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

#Configuration bd
app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://postgres:20255@localhost/systemeHabilitation2'
db.init_app(app)
migrate.init_app(app, db)
mail = Mail(app)
# login_manager = LoginManager(app)
app.config['JWT_ACCESS_TOKEN_EXPIRES']=timedelta(hours=5)
app.config['JWT_REFRESH_TOKEN_EXPIRES']=timedelta(days=2)
app.config['JWT_SECRET_KEY'] = 'adn17'
jwt = JWTManager(app)
active_tokens = set()

#Des variables globales

session_tokens=read_sessions_file()





# session_tokens=read_sessions_file()

def send_mail(email,template_mail,msg_title,msg_body1,msg_body2,msg_success,msg_error,link_reset,sender=app.config['MAIL_USERNAME']):
    msg=Message(msg_title,sender=sender,recipients=[email])
    data={
        'app_name':'AccessCheck',
        'title':msg_title,
        'body1':msg_body1,
        'body2':msg_body2,
        'linkReset':link_reset
    }
    msg.html=render_template(template_mail,data=data)
    try:
        mail.send(msg)
        return True
    except Exception as e:
        print(e)
        return False

# @login_manager.user_loader
# def load_user(auth_id):
#     return Authentification.query.get(auth_id)

@app.route('/charger', methods=["GET"])
def charger():
    # print(echantillonneur(500))
    # a=ctrl_mdp()
    # print(type(a['population']))
    # authentification=Authentification(login='test3',password='1234')
    # db.session.add(authentification)
    # db.session.commit()
    # admin1=Administrateur(id_login=1,nom='COULIBALY',prenom='Ange',telephone='0757558141',email='coulibaly.ange@inhpb.ci')
    # db.session.add(admin1)
    # db.session.commit()
    # admin=Utilisateur(id_login=1,idadmin=1,nom="DOUKOURE",prenom="Almamy",telephone="0545021210",departement='DACRQ',email='almaadoukoure@gmail.com',role='Responsable')
    # db.session.add(admin)
    # db.session.commit()
    # admin=StrategieDeMdp(idadmin=1,libele="strategie 1",length=8,complexite='alphanumérique',lifetime=90,histo_mdp=3,nb_tentative=3)
    # admin=StrategieDEchantillonnage(idadmin=1,libele="strategie 1",plages={"plage 1":[None,19,4],"plage 2":[20,49,6],"plage 3":[50,99,10],"plage 4":[100,199,20],"plage 5":[200,None,4]})
    # db.session.add(admin)
    # db.session.commit()
    # couche1=Couche('APP')
    # couche2=Couche('BD')
    # couche3=Couche('OS')
    # db.session.add_all([couche1,couche2,couche3])
    # db.session.commit()
    # a=Historique(idcontrole=1,lifetime=datetime.now()+timedelta(days=14))
    # db.session.add(a)
    # db.session.commit()
    # admin=StrategieDEchantillonnage(idadmin=1,libele="strategie 11",plages={"plage 1":[None,19,4],"plage 2":[20,49,6],"plage 3":[50,99,10],"plage 4":[100,199,20],"plage 5":[200,None,4]})
    # db.session.add(admin)
    # db.session.commit()
    a=Controle.query.get(4)
    b=ctrl_dormants(1,'standard.xlsx')
    print(type(b['population']))
    return a.population_found
# db.session.add(authentification)
# db.session.commit()


#admin1=Administrateur(id_login=1,nom='SORO',prenom='Ibrahim',telephone='0957558141',email='almamy.doukoure18@inhpb.ci')
# admin=Utilisateur(id_login=1,idadmin=1,nom="Angora",prenom="Aimé",telephone="0555021210",departement='DACRQ',email='adn@inphb.ci',role='Controleur')
# admin=StrategieDeMdp(idadmin=1,libele="strategie 1",length=10,complexite='alphanumérique',lifetime=90,histo_mdp=3,nb_tentative=3)
# admin=StrategieDEchantillonnage(idadmin=1,libele="strategie 1",plages={"plage 1":[None,19,4],"plage 2":[20,49,6],"plage 3":[50,99,10],"plage 4":[100,199,20],"plage 5":[200,None,4]})
# db.session.add(admin)
# db.session.commit()

@app.route('/', methods=['GET'])
def home():
    return "<h1>Annuaire Internet</h1><p>Ce site est le prototype d’une API mettant à disposition des données sur les employés d’une entreprise.</p>"

@app.route('/creation',methods=['GET','POST'])
@jwt_required()
def creation():
    extraction_brute=read_dataframe1(f"saved/{session.get('username')}/extraction_brute.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_brute.json") else {}
    extraction_nmoins1=read_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_nmoins1.json") else {}
    colonnes=read_dictionary2(f"saved/{session.get('username')}/colonnes.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes.json") else {}
    feuilles=read_dictionary1(f"saved/{session.get('username')}/feuilles.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/feuilles.json") else {}
    if request.method == 'POST':
        couche = int(request.json.get('couche'))
        file= request.json.get('filename')
        file = secure_filename(file)
        file=os.path.join(app.config['UPLOAD_FOLDER'], file)
        datedebut = datetime.strptime(request.json.get('datedebut'), '%Y-%m-%dT%H:%M:%S.%fZ')
        datedebut=datedebut.strftime('%Y-%m-%d')
        datefin = datetime.strptime(request.json.get('datefin'), '%Y-%m-%dT%H:%M:%S.%fZ')
        datefin=datefin.strftime('%Y-%m-%d')
        # colonnes=request.json.get('corresColonnes')
        # feuilles=request.json.get('corresFeuilles')
        # datefin = request.json.get('datefin')
        # df=pd.read_excel(file,sheet_name='extraction_brute')
        a=ctrl_creation(extraction_brute,extraction_nmoins1,feuilles,colonnes,int(couche),file,datedebut,datefin)
        return a
    return None
    
    # c=StrategieDEchantillonnage(idadmin=1,libele="strategie 1",plages={"plage 1":[None,19,4],"plage 2":[20,49,6],"plage 3":[50,99,10],"plage 4":[100,199,20],"plage 5":[200,None,4]})
    # print(type(Controle.query.get(4).population_found))
    # print(type(a["population"]))
    # db.session.add(b)
    # db.session.commit()
    
@app.route('/modification',methods=['GET','POST'])
@jwt_required()
def modification():
    extraction_brute=read_dataframe1(f"saved/{session.get('username')}/extraction_brute.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_brute.json") else {}
    extraction_nmoins1=read_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_nmoins1.json") else {}
    colonnes=read_dictionary2(f"saved/{session.get('username')}/colonnes.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes.json") else {}
    feuilles=read_dictionary1(f"saved/{session.get('username')}/feuilles.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/feuilles.json") else {}
    # colonnes_all=read_dictionary3(f"saved/{session.get('username')}/colonnes_all.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes_all.json") else {}
    if request.method == 'POST':
        couche = int(request.json.get('couche'))
        file= request.json.get('filename')
        file = secure_filename(file)
        file=os.path.join(app.config['UPLOAD_FOLDER'], file)
        # colonnes=request.json.get('colonnes')
        # feuilles=request.json.get('feuilles')
        a=ctrl_mofi_profil(extraction_brute,extraction_nmoins1,feuilles,colonnes,int(couche),file)
        return a
    return None

@app.route('/departs',methods=['GET','POST'])
@jwt_required()
def departs():
    extraction_brute=read_dataframe1(f"saved/{session.get('username')}/extraction_brute.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_brute.json") else {}
    extraction_nmoins1=read_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_nmoins1.json") else {}
    sortie_interne=read_dataframe3(f"saved/{session.get('username')}/sortie_interne.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/sortie_interne.json") else {}
    sortie_externe=read_dataframe4(f"saved/{session.get('username')}/sortie_externe.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/sortie_externe.json") else {}
    sortie_gnoc=read_dataframe5(f"saved/{session.get('username')}/sortie_gnoc.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/sortie_gnoc.json") else {}
    sortie_franchise=read_dataframe6(f"saved/{session.get('username')}/sortie_franchise.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/sortie_franchise.json") else {}
    colonnes=read_dictionary2(f"saved/{session.get('username')}/colonnes.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes.json") else {}
    feuilles=read_dictionary1(f"saved/{session.get('username')}/feuilles.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/feuilles.json") else {}
    # colonnes_all=read_dictionary3(f"saved/{session.get('username')}/colonnes_all.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes_all.json") else {}
    if request.method == 'POST':
        couche = int(request.json.get('couche'))
        file= request.json.get('filename')
        file = secure_filename(file)
        file=os.path.join(app.config['UPLOAD_FOLDER'], file)
        # colonnes=request.json.get('colonnes')
        # feuilles=request.json.get('feuilles')
        a=ctrl_demissionnaires(extraction_brute,extraction_nmoins1,sortie_interne,sortie_externe,sortie_franchise,sortie_gnoc,feuilles,colonnes,int(couche),'internes',file)
        b=ctrl_demissionnaires(extraction_brute,extraction_nmoins1,sortie_interne,sortie_externe,sortie_franchise,sortie_gnoc,feuilles,colonnes,int(couche),'externes',file)
        c=ctrl_demissionnaires(extraction_brute,extraction_nmoins1,sortie_interne,sortie_externe,sortie_franchise,sortie_gnoc,feuilles,colonnes,int(couche),'gnoc',file)
        d=ctrl_demissionnaires(extraction_brute,extraction_nmoins1,sortie_interne,sortie_externe,sortie_franchise,sortie_gnoc,feuilles,colonnes,int(couche),'franchises',file)
        # print(len(a['result_all']))
        # print(b['result_all'])
        # e=pd.concat([a['result_all'],b['result_all'],c['result_all'],d['result_all']], axis=0)
        e=pd.DataFrame(a['result_all']+b['result_all']+c['result_all']+d['result_all'])
        return {'internes':a,'externes':b,'gnoc':c,'franchises':d,'result_all':json.loads(e.to_json(date_format='iso',orient='records'))}
    return None
#   return ctrl_desac_reac(3,'standard_osv3.xlsx')
@app.route('/dormants',methods=['GET','POST'])
@jwt_required()
def dormants():
    extraction_brute=read_dataframe1(f"saved/{session.get('username')}/extraction_brute.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_brute.json") else {}
    extraction_nmoins1=read_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_nmoins1.json") else {}
    colonnes=read_dictionary2(f"saved/{session.get('username')}/colonnes.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes.json") else {}
    feuilles=read_dictionary1(f"saved/{session.get('username')}/feuilles.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/feuilles.json") else {}
    # colonnes_all=read_dictionary3(f"saved/{session.get('username')}/colonnes_all.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes_all.json") else {}
    if request.method == 'POST':
        couche = int(request.json.get('couche'))

        # dmd = datetime.strptime(request.json.get('dmd'), '%Y-%m-%dT%H:%M:%S.%fZ')
        # dmd=dmd.strftime('%Y-%m-%d')
        date = request.json.get('dmd')
        dmd = datetime.fromisoformat(date)
        dmd = dmd.strftime('%Y-%m-%d')
        # print(dmd)
        file= request.json.get('filename')
        file = secure_filename(file)
        file=os.path.join(app.config['UPLOAD_FOLDER'], file)
        # colonnes=request.json.get('colonnes')
        # feuilles=request.json.get('feuilles')
        a=ctrl_dormants(extraction_brute,extraction_nmoins1,feuilles,colonnes,int(couche),file,dmd)
        return a
    return None

@app.route('/cree_desac',methods=['GET','POST'])
@jwt_required()
def cree_desac():
    extraction_brute=read_dataframe1(f"saved/{session.get('username')}/extraction_brute.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_brute.json") else {}
    extraction_nmoins1=read_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_nmoins1.json") else {}
    colonnes=read_dictionary2(f"saved/{session.get('username')}/colonnes.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes.json") else {}
    feuilles=read_dictionary1(f"saved/{session.get('username')}/feuilles.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/feuilles.json") else {}
    # colonnes_all=read_dictionary3(f"saved/{session.get('username')}/colonnes_all.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes_all.json") else {}
    if request.method == 'POST':
        couche = int(request.json.get('couche'))
        file= request.json.get('filename')
        file = secure_filename(file)
        file=os.path.join(app.config['UPLOAD_FOLDER'], file)
        # colonnes=request.json.get('colonnes')
        # feuilles=request.json.get('feuilles')
        a=ctrl_cree_desac_moins1(extraction_brute,extraction_nmoins1,feuilles,colonnes,int(couche),file)
        return a
    return None

@app.route('/nomenclatures',methods=['GET','POST'])
@jwt_required()
def nomenclatures():
    extraction_brute=read_dataframe1(f"saved/{session.get('username')}/extraction_brute.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_brute.json") else {}
    extraction_nmoins1=read_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_nmoins1.json") else {}
    colonnes=read_dictionary2(f"saved/{session.get('username')}/colonnes.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes.json") else {}
    feuilles=read_dictionary1(f"saved/{session.get('username')}/feuilles.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/feuilles.json") else {}
    # colonnes_all=read_dictionary3(f"saved/{session.get('username')}/colonnes_all.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes_all.json") else {}
    if request.method == 'POST':
        couche = int(request.json.get('couche'))
        file= request.json.get('filename')
        file = secure_filename(file)
        file=os.path.join(app.config['UPLOAD_FOLDER'], file)
        # colonnes=request.json.get('colonnes')
        # feuilles=request.json.get('feuilles')
        a=ctrl_nomenclatures(extraction_brute,extraction_nmoins1,feuilles,colonnes,int(couche),file)
        return a
    return None
@app.route('/orphelins',methods=['GET','POST'])
@jwt_required()
def orphelins():
    extraction_brute=read_dataframe1(f"saved/{session.get('username')}/extraction_brute.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_brute.json") else {}
    extraction_nmoins1=read_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_nmoins1.json") else {}
    colonnes=read_dictionary2(f"saved/{session.get('username')}/colonnes.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes.json") else {}
    feuilles=read_dictionary1(f"saved/{session.get('username')}/feuilles.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/feuilles.json") else {}
    # colonnes_all=read_dictionary3(f"saved/{session.get('username')}/colonnes_all.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes_all.json") else {}
    if request.method == 'POST':
        couche = int(request.json.get('couche'))
        file= request.json.get('filename')
        file = secure_filename(file)
        file=os.path.join(app.config['UPLOAD_FOLDER'], file)
        # colonnes=request.json.get('colonnes')
        # feuilles=request.json.get('feuilles')
        a=ctrl_orphelins(extraction_brute,extraction_nmoins1,feuilles,colonnes,int(couche),file)
        return a
    return None

@app.route('/inactifs',methods=['GET','POST'])
@jwt_required()
def inactfis():
    extraction_brute=read_dataframe1(f"saved/{session.get('username')}/extraction_brute.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_brute.json") else {}
    extraction_nmoins1=read_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_nmoins1.json") else {}
    colonnes=read_dictionary2(f"saved/{session.get('username')}/colonnes.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes.json") else {}
    feuilles=read_dictionary1(f"saved/{session.get('username')}/feuilles.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/feuilles.json") else {}
    # colonnes_all=read_dictionary3(f"saved/{session.get('username')}/colonnes_all.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes_all.json") else {}
    if request.method == 'POST':
        couche = int(request.json.get('couche'))
        file= request.json.get('filename')
        file = secure_filename(file)
        file=os.path.join(app.config['UPLOAD_FOLDER'], file)
        # colonnes=request.json.get('colonnes')
        # feuilles=request.json.get('feuilles')
        a=ctrl_inactifs(extraction_brute,extraction_nmoins1,feuilles,colonnes,int(couche),file)
        return a
    return None
@app.route('/desac_reac',methods=['GET','POST'])
@jwt_required()
def desac_reac():
    extraction_brute=read_dataframe1(f"saved/{session.get('username')}/extraction_brute.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_brute.json") else {}
    extraction_nmoins1=read_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_nmoins1.json") else {}
    colonnes=read_dictionary2(f"saved/{session.get('username')}/colonnes.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes.json") else {}
    feuilles=read_dictionary1(f"saved/{session.get('username')}/feuilles.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/feuilles.json") else {}
    # colonnes_all=read_dictionary3(f"saved/{session.get('username')}/colonnes_all.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes_all.json") else {}
    if request.method == 'POST':
        couche = int(request.json.get('couche'))
        file= request.json.get('filename')
        file = secure_filename(file)
        file=os.path.join(app.config['UPLOAD_FOLDER'], file)
        # colonnes=request.json.get('colonnes')
        # feuilles=request.json.get('feuilles')
        a=ctrl_desac_reac(extraction_brute,extraction_nmoins1,feuilles,colonnes,int(couche),file)
        return a
    return None

@app.route('/dupliques',methods=['GET','POST'])
@jwt_required()
def dupliques():
    extraction_brute=read_dataframe1(f"saved/{session.get('username')}/extraction_brute.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_brute.json") else {}
    extraction_nmoins1=read_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_nmoins1.json") else {}
    colonnes=read_dictionary2(f"saved/{session.get('username')}/colonnes.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes.json") else {}
    feuilles=read_dictionary1(f"saved/{session.get('username')}/feuilles.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/feuilles.json") else {}
    # colonnes_all=read_dictionary3(f"saved/{session.get('username')}/colonnes_all.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes_all.json") else {}
    if request.method == 'POST':
        couche = int(request.json.get('couche'))
        file= request.json.get('filename')
        file = secure_filename(file)
        file=os.path.join(app.config['UPLOAD_FOLDER'], file)
        # colonnes=request.json.get('colonnes')
        # feuilles=request.json.get('feuilles')
        a=ctrl_dupliques(extraction_brute,extraction_nmoins1,feuilles,colonnes,int(couche),file)
        return a
    return None

@app.route('/ctrlmdp',methods=['GET','POST'])
@jwt_required()
def ctrlmdp():
    extraction_brute=read_dataframe1(f"saved/{session.get('username')}/extraction_brute.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_brute.json") else {}
    extraction_nmoins1=read_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_nmoins1.json") else {}
    colonnes=read_dictionary2(f"saved/{session.get('username')}/colonnes.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes.json") else {}
    feuilles=read_dictionary1(f"saved/{session.get('username')}/feuilles.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/feuilles.json") else {}
    # colonnes_all=read_dictionary3(f"saved/{session.get('username')}/colonnes_all.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes_all.json") else {}
    if request.method == 'POST':
        file= request.json.get('filename')
        file = secure_filename(file)
        file=os.path.join(app.config['UPLOAD_FOLDER'], file)
        # colonnes=request.json.get('colonnes')
        # feuilles=request.json.get('feuilles')
        a=ctrl_mdp(extraction_brute,extraction_nmoins1,feuilles,colonnes,file)
        return a
    return None

@app.route('/save',methods=['GET','POST'])
# @login_required
def saveControle():
    if request.method == 'POST':
        idauth=int(request.json.get('idauth'))
        iduser=Utilisateur.query.filter_by(id_login=idauth).first().iduser
        idcouche = int(request.json.get('idcouche'))
        filename= request.json.get('filename')
        filename = secure_filename(filename)
        type=request.json.get('type')
        nb_popu=int(request.json.get('nb_population')) if request.json.get('nb_population') else None
        population_found=request.json.get('population_found')
        echan_found=request.json.get('echan_found') 
        datedebut= request.json.get('datedebut')
        datefin= request.json.get('datefin')
        datedebut = datetime.strptime(request.json.get('datedebut'), '%Y-%m-%dT%H:%M:%S.%fZ') if datedebut else None
        datedebut=datedebut.strftime('%Y-%m-%d') if datedebut!=None else None
        datefin = datetime.strptime(request.json.get('datefin'), '%Y-%m-%dT%H:%M:%S.%fZ') if datefin else None
        datefin=datefin.strftime('%Y-%m-%d') if datefin!=None else None
        b=Controle(idcouche=idcouche,idsmdp=None,filename=filename,idsechan=47,type=type,nb_population=nb_popu,population_found=population_found,echan_found=echan_found if echan_found !=None else None,date_realisation=datetime.now(),id_resp=None,commentaire=None,date_validation=None)
        
        db.session.add(b)
        db.session.commit()
        c=PSR(iduser=iduser,idcontrole=b.idcontrole,date_debut=datedebut,date_fin=datefin)
        db.session.add(c)
        db.session.commit()
        return jsonify({'message':'succes'})
# Feuilles prédéfinies
feuilles_predefinies = ['extraction brute', 'exptraction précédente', 'Sortie interne OCI']

# Colonnes prédéfinies
colonnes_predefinies = ['LOGIN', 'DATE_CREATION', 'PROFIL']
#pas encore ok
# Vérifier et accepter uniquement les fichiers image
def allowed_file(filename):
    ALLOWED_EXTENSIONS = {'xlsx','xlsb','xlsm','xls'}
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


@cross_origin()
# @login_required
@jwt_required()
@app.route('/upload', methods=['GET', 'POST'])
def upload():
    supprimer_historiques()
    
    colonnes_utiles={"1":["LOGIN","CUID","NOM","PRENOMS","NOM_COMPLET","DATE_CREATION","PROFIL","STATUT","DATE_DE_DERNIERE_CONNEXION","DATE_DESACTIVATION","Attributs",'Valeur application'],
                        "2":["LOGIN","CUID","NOM","PRENOMS","NOM_COMPLET","DATE_CREATION","PROFIL","STATUT","DATE_DE_DERNIERE_CONNEXION","DATE_DESACTIVATION","Attribut",'Valeur application'],
                        "3":["LOGIN","CUID","NOM","PRENOMS","NOM_COMPLET","DATE_CREATION","PROFIL","STATUT","DATE_DE_DERNIERE_CONNEXION","DATE_DESACTIVATION","Attributs",'Valeur application']
                    }
    feuilles_utiles={"1":["extraction_brute","extraction_precedente","sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC","politique_mot_de_passe"],
                        "2":["extraction_brute","extraction_precedente","sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC","politique_mot_de_passe"],
                        "3":["Control 1","Control 3","Control 8","Control 1 N-1","Control 8 N-1","sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC","politique_mot_de_passe"]
                    }
    
    
    file=request.files['file']
    couche=request.form.get('couche')
    # file = data['file']
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        file.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
        filename=os.path.join(app.config['UPLOAD_FOLDER'], filename)
        xl = pd.ExcelFile(filename)
        sheet_names = xl.sheet_names
        # Créer la correspondance entre les feuilles et les jours de la semaine
        
        colonnes_corres={}
        colonnes_all1={}
        correspondance = {}

        for sheet in sheet_names:
            df=pd.read_excel(filename,sheet_name=sheet)
            colonnes_all1[sheet]=df.columns.values.tolist()
        write_dictionary3(f"saved/{session.get('username')}/colonnes_all.json",colonnes_all1)
        # print(colonnes_all1.key())
        # session['colonnes_all']=colonnes_all1

        for feuille in feuilles_utiles[couche]:
            # Vous pouvez ajouter une logique ici pour déterminer le jour de la semaine correspondant à chaque feuille
            correspondance[feuille] = rewritesheet(sheet_names,[feuille])
        
        for i in correspondance.keys():
            if  i  not in ["sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC"]:
                if couche=="1":
                    colonnes_corres[i]=rewriteextractionapp(colonnes_all1[correspondance[i]])[1]
                    # colonnes_corres[i]=rewriteextractionapp(filename,correspondance[i])[1]
                    for j in colonnes_utiles[couche]:
                        if j not in list(colonnes_corres[i].keys()) and j not in ["Attributs",'Valeur application'] and i!='politique_mot_de_passe':
                            colonnes_corres[i][j]='-'
                        if j not in list(colonnes_corres[i].keys()) and j in ["Attributs",'Valeur application'] and i=='politique_mot_de_passe':
                            colonnes_corres[i][j]='-'
                if couche =='2':
                    colonnes_corres[i]=rewriteextractionbd(colonnes_all1[correspondance[i]])[1]
                    for j in colonnes_utiles[couche]:
                        if j not in list(colonnes_corres[i].keys()) and j not in ["Attributs",'Valeur application'] and i!='politique_mot_de_passe':
                            colonnes_corres[i][j]='-'
                        if j not in list(colonnes_corres[i].keys()) and j in ["Attributs",'Valeur application'] and i=='politique_mot_de_passe':
                            colonnes_corres[i][j]='-'
                if couche=='3':
                    colonnes_corres[i]=rewriteextractionos(colonnes_all1)[1]
                    for j in colonnes_utiles[couche]:
                        if j not in list(colonnes_corres[i].keys()) and j not in ["Attributs",'Valeur application'] and i!='politique_mot_de_passe':
                            colonnes_corres[i][j]='-'
                        if j not in list(colonnes_corres[i].keys()) and j in ["Attributs",'Valeur application'] and i=='politique_mot_de_passe':
                            colonnes_corres[i][j]='-'
            else:
                colonnes_corres[i]=rewritesortie(filename,correspondance[i])[1]
                for j in ['Login AD','CUID','DATE_DEPART','NOM','PRENOMS','NOM_COMPLET']:
                        if j not in list(colonnes_corres[i].keys()) and j not in ["Attributs",'Valeur application'] and i!='politique_mot_de_passe':
                            colonnes_corres[i][j]='-'
            if len(colonnes_corres[i])==0:
                for j in colonnes_utiles[couche]:
                    colonnes_corres[i][j]='-'
            
       
        # print(colonnes_corres)     
        return jsonify({'1':correspondance,'2':sheet_names, '3':colonnes_corres,'4':colonnes_all1})
    else :
        return None 


@cross_origin()
# @login_required
@jwt_required()
@app.route('/uploadd', methods=['GET', 'POST'])
def upload2():
    # global extraction_brute
    # global extraction_nmoins1
    # global colonnes_all

    extraction_brute=read_dataframe1(f"saved/{session.get('username')}/extraction_brute.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_brute.json") else {}
    extraction_nmoins1=read_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_nmoins1.json") else {}
    colonnes_all=read_dictionary3(f"saved/{session.get('username')}/colonnes_all.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes_all.json") else {}
    # colonnes_all=read_dictionary3()
    colonnes_utiles={"1":["LOGIN","CUID","NOM","PRENOMS","NOM_COMPLET","DATE_CREATION","PROFIL","STATUT","DATE_DE_DERNIERE_CONNEXION","DATE_DESACTIVATION","Attributs",'Valeur application'],
                        "2":["LOGIN","CUID","NOM","PRENOMS","NOM_COMPLET","DATE_CREATION","PROFIL","STATUT","DATE_DE_DERNIERE_CONNEXION","DATE_DESACTIVATION","LIMIT","RESOURCE","Attributs",'Valeur application'],
                        "3":["LOGIN","CUID","NOM","PRENOMS","NOM_COMPLET","DATE_CREATION","PROFIL","STATUT","DATE_DE_DERNIERE_CONNEXION","DATE_DESACTIVATION","Attributs",'Valeur application']
                    }
    feuilles_utiles={"1":["extraction_brute","extraction_precedente","sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC","politique_mot_de_passe"],
                        "2":["extraction_brute","extraction_precedente","sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC","politique_mot_de_passe"],
                        "3":["Control 1","Control 3","Control 8","Control 1 N-1","Control 8 N-1","sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC","politique_mot_de_passe"]
                    }
    correspondance=request.json.get('correspondance')
    # print(correspondance)
    couche=request.json.get('couche')
    filename=request.json.get('filename')
    filename = secure_filename(filename)
    # file.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
    filename=os.path.join(app.config['UPLOAD_FOLDER'], filename)
    
        # try:
        #     correspondance=json.loads(correspondance)
        #     print(correspondance)
        # except json.JSONDecodeError as e:
        #     print("Erreur lors de la conversion en JSON :", e)
    # file = data['file']
    # Créer la correspondance entre les feuilles et les jours de la semaine
    
    colonnes_corres={}

    # print(colonnes_all)
    try : 
        for i in correspondance.keys():
            if  i  not in ["sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC"]:
                if couche=="1":

                    colonnes_corres[i]=rewriteextractionapp(colonnes_all[correspondance[i]])[1]
                    for j in colonnes_utiles[couche]:
                            if j not in list(colonnes_corres[i].keys()) and j not in ["Attributs",'Valeur application'] and i!='politique_mot_de_passe':
                                colonnes_corres[i][j]='-'
                            if j not in list(colonnes_corres[i].keys()) and j in ["Attributs",'Valeur application'] and i=='politique_mot_de_passe':
                                colonnes_corres[i][j]='-'
                if couche =='2':
                    colonnes_corres[i]=rewriteextractionbd(colonnes_all[correspondance[i]])[1]
                    for j in colonnes_utiles[couche]:
                            if j not in list(colonnes_corres[i].keys()) and j not in ["Attributs",'Valeur application'] and i!='politique_mot_de_passe':
                                colonnes_corres[i][j]='-'
                            if j not in list(colonnes_corres[i].keys()) and j in ["Attributs",'Valeur application'] and i=='politique_mot_de_passe':
                                colonnes_corres[i][j]='-'
                if couche=='3':
                    colonnes_corres[i]=rewriteextractionos(colonnes_all)[1]
                    for j in colonnes_utiles[couche]:
                            if j not in list(colonnes_corres[i].keys()) and j not in ["Attributs",'Valeur application'] and i!='politique_mot_de_passe':
                                colonnes_corres[i][j]='-'
                            if j not in list(colonnes_corres[i].keys()) and j in ["Attributs",'Valeur application'] and i=='politique_mot_de_passe':
                                colonnes_corres[i][j]='-'
            else:
                colonnes_corres[i]=rewritesortie(filename,correspondance[i])[1]
                for j in ['Login AD','CUID','DATE_DEPART','NOM','PRENOMS','NOM_COMPLET']:
                            if j not in list(colonnes_corres[i].keys()) and j not in ["Attributs",'Valeur application'] and i!='politique_mot_de_passe':
                                colonnes_corres[i][j]='-'
            
            if len(colonnes_corres[i])==0:
                for j in colonnes_utiles[couche]:
                    colonnes_corres[i][j]='-'
            # print(colonnes_corres)
            # write_dictionary1(f"saved/{session.get('username')}/colonnes.json",colonnes_corres)
        return jsonify({'3':colonnes_corres})
    except Exception as e:
        error_msg="Une erreur s'est produite:"+str(e)
        print(error_msg)
        return jsonify({'error':error_msg})


cross_origin()
# @login_required
@app.route('/resetfile', methods=['GET', 'POST'])
@jwt_required()
def resetfile():
    # current_token = request.headers.get('Authorization').replace('Bearer ', '')
    current_user=get_jwt_identity()
    dossierSupprimer=f'saved/{current_user}'
    if shutil.os.path.exists(dossierSupprimer):
        # Vérifie si le dossier existe
        if shutil.os.path.isdir(dossierSupprimer):
            # Vérifie si c'est un dossier (et non un fichier)
            try:
                shutil.rmtree(dossierSupprimer)
                print(f"Dossier '{dossierSupprimer}' et son contenu ont été supprimés avec succès.")
                os.makedirs(dossierSupprimer)
            except OSError as e:
                print(f"Erreur lors de la suppression du fichier : {e}")
    return jsonify({'msg':'succes'})


@cross_origin()
@app.route('/saveCorrespondance', methods=["GET","POST"])
def saveCorres():
    # global colonnes
    # global feuilles
    # global extraction_brute
    # global extraction_nmoins1
    # global sortie_interne
    # global sortie_externe
    # global sortie_gnoc
    # global sortie_franchise

    extraction_brute=read_dataframe1(f"saved/{session.get('username')}/extraction_brute.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_brute.json") else {}
    extraction_nmoins1=read_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/extraction_nmoins1.json") else {}
    sortie_interne=read_dataframe3(f"saved/{session.get('username')}/sortie_interne.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/sortie_interne.json") else {}
    sortie_externe=read_dataframe4(f"saved/{session.get('username')}/sortie_externe.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/sortie_externe.json") else {}
    sortie_gnoc=read_dataframe5(f"saved/{session.get('username')}/sortie_gnoc.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/sortie_gnoc.json") else {}
    sortie_franchise=read_dataframe6(f"saved/{session.get('username')}/sortie_franchise.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/sortie_franchise.json") else {}
    colonnes=read_dictionary2(f"saved/{session.get('username')}/colonnes.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes.json") else {}
    feuilles=read_dictionary1(f"saved/{session.get('username')}/feuilles.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/feuilles.json") else {}
    # colonnes_all=read_dictionary3(f"saved/{session.get('username')}/colonnes_all.json") if session.get('username') and os.path.exists(f"saved/{session.get('username')}/colonnes_all.json") else {}
    
    colonnes=request.json.get('colonnes')
    print('------')
    print(colonnes)
    feuilles=request.json.get('feuilles')
    couche=int(request.json.get('couche'))
    filename=request.json.get('filename')
    filename = secure_filename(filename)
    filename=os.path.join(app.config['UPLOAD_FOLDER'], filename)
    if(couche!=3):
        extraction_nmoins1=rewritefinal(colonnes['extraction_precedente'],filename,feuilles['extraction_precedente'])
        extraction_nmoins1.columns = [col.strip() for col in extraction_nmoins1.columns]
        # extraction_nmoins1 = extraction_nmoins1.drop_duplicates(subset=['LOGIN', 'PROFIL'])
        extraction_brute=rewritefinal(colonnes['extraction_brute'],filename,feuilles['extraction_brute'])
        extraction_brute.columns = [col.strip() for col in extraction_brute.columns]
        # print('----')
        # print(extraction_nmoins1.columns)
        # print('----')
        # extraction_brute = extraction_brute.drop_duplicates(subset=['LOGIN', 'PROFIL'])
    elif(couche==3):
        extraction_nmoins1=rewritefinal2([colonnes['Control 1 N-1'],colonnes['Control 8 N-1']],filename,[feuilles['Control 1 N-1'],feuilles['Control 8 N-1']])
        extraction_nmoins1 = extraction_nmoins1.rename(columns=lambda x: x.strip())
        # extraction_nmoins1 = extraction_nmoins1.drop_duplicates(subset=['LOGIN', 'PROFIL'])
        extraction_brute=rewritefinal2([colonnes['Control 1'],colonnes['Control 8'],colonnes['Control 3']],filename,[feuilles['Control 1'],feuilles['Control 8'],feuilles['Control 3']])   
        extraction_brute = extraction_brute.rename(columns=lambda x: x.strip())
        # extraction_brute = extraction_brute.drop_duplicates(subset=['LOGIN', 'PROFIL'])
    
    sortie_interne=rewritefinal(colonnes['sortie_interne_OCI'],filename,feuilles['sortie_interne_OCI'])
    
    if 'CUID' in sortie_interne and 'DATE_DEPART' in sortie_interne:
        df_cuid_internes = sortie_interne[['CUID', 'DATE_DEPART']]
        df_login_internes = sortie_interne[['Login AD', 'DATE_DEPART']].rename(columns={'Login AD': 'CUID'})
        # Concaténez les deux DataFrames verticalement
        sortie_interne = pd.concat([df_cuid_internes, df_login_internes], axis=0, ignore_index=True)
        sortie_interne = sortie_interne.dropna(subset=['CUID'])
        # sortie_interne = sortie_interne.dropna(subset=['DATE_DEPART'])
        sortie_interne = sortie_interne.drop_duplicates(subset=['CUID'])

    sortie_externe=rewritefinal(colonnes['sortie_externe'],filename,feuilles['sortie_externe'])
    if 'CUID' in sortie_externe and 'DATE_DEPART' in sortie_externe:
        df_cuid_externes = sortie_externe[['CUID', 'DATE_DEPART']]
        df_login_externes = sortie_externe[['Login AD', 'DATE_DEPART']].rename(columns={'Login AD': 'CUID'})
        sortie_externe = pd.concat([df_cuid_externes, df_login_externes], axis=0, ignore_index=True)
        sortie_externe = sortie_externe.dropna(subset=['CUID'])
        # sortie_externe = sortie_externe.dropna(subset=['DATE_DEPART'])
        sortie_externe = sortie_externe.drop_duplicates(subset=['CUID'])

    sortie_gnoc=rewritefinal(colonnes['sortie_GNOC'],filename,feuilles['sortie_GNOC'])
    if 'CUID' in sortie_gnoc and 'DATE_DEPART' in sortie_gnoc:
        df_cuid_gnoc = sortie_gnoc[['CUID', 'DATE_DEPART']]
        df_login_gnoc = sortie_gnoc[['Login AD', 'DATE_DEPART']].rename(columns={'Login AD': 'CUID'})
        sortie_gnoc = pd.concat([df_cuid_gnoc, df_login_gnoc], axis=0, ignore_index=True)
        sortie_gnoc = sortie_gnoc.dropna(subset=['CUID'])
        # sortie_gnoc = sortie_gnoc.dropna(subset=['CUID'])
        # sortie_gnoc = sortie_gnoc.dropna(subset=['DATE_DEPART'])
        sortie_gnoc = sortie_gnoc.drop_duplicates(subset=['CUID'])

    sortie_franchise=rewritefinal(colonnes['sortie_franchise'],filename,feuilles['sortie_franchise']) 
    if 'CUID' in sortie_franchise and 'DATE_DEPART' in sortie_franchise:
        df_cuid_franchise = sortie_franchise[['CUID', 'DATE_DEPART']]
        df_login_franchise = sortie_franchise[['Login AD', 'DATE_DEPART']].rename(columns={'Login AD': 'CUID'})
        sortie_franchise = pd.concat([df_cuid_franchise, df_login_franchise], axis=0, ignore_index=True)
        sortie_franchise = sortie_franchise.dropna(subset=['CUID'])
        # sortie_franchise = sortie_franchise.dropna(subset=['CUID'])
        # sortie_franchise = sortie_franchise.dropna(subset=['DATE_DEPART'])
        sortie_franchise = sortie_franchise.drop_duplicates(subset=['CUID'])

    write_dataframe1(f"saved/{session.get('username')}/extraction_brute.json",extraction_brute)
    # session['extraction_brute']=extraction_brute.to_dict()
    write_dataframe2(f"saved/{session.get('username')}/extraction_nmoins1.json",extraction_nmoins1)
    # session['extraction_nmoins1']=extraction_nmoins1.to_dict()
    write_dataframe3(f"saved/{session.get('username')}/sortie_interne.json",sortie_interne)
    # session['sortie_interne']=sortie_interne.to_dict()
    write_dataframe4(f"saved/{session.get('username')}/sortie_externe.json",sortie_externe)
    # session['sortie_externe']=sortie_externe.to_dict()
    write_dataframe5(f"saved/{session.get('username')}/sortie_gnoc.json",sortie_gnoc)
    # session['sortie_gnoc']=sortie_gnoc.to_dict()
    write_dataframe6(f"saved/{session.get('username')}/sortie_franchise.json",sortie_franchise)
    # session['sortie_franchise']=sortie_franchise.to_dict()
    write_dictionary1(f"saved/{session.get('username')}/feuilles.json",feuilles)
    # session['feuilles']=feuilles
    write_dictionary2(f"saved/{session.get('username')}/colonnes.json",colonnes)
    # session['colonnes']=colonnes
    return jsonify({'message':'succes'})
@cross_origin()
# @login_required
@app.route('/changecorres', methods=['GET', 'POST'])
def changecorres():
    couche=request.json.get('selectedCouche')
    filename=request.json.get('filename')
    sheetName=request.json.get('sheetName')
    value=request.json.get('value')
    values=request.json.get('values')
    if  sheetName  not in ["sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC"]:
        if couche=='1':
            cols=rewriteextractionapp(filename,value)[1]
        if couche=='2':
            cols=rewriteextractionbd(filename,value)[1]
        if couche=='1':
            cols=rewriteextractionos(filename,values)[1]
    else:
        cols=rewritesortie(filename,value)
    return cols
    

# def upload_formatage():
#     try:
#         colonnes_utiles={"1":["LOGIN","CUID","NOM","PRENOM","NOM_COMPLET","DATE_CREATION","PROFIL","STATUT","DATE_DE_DERNIERE_CONNEXION","DATE_DESACTIVATION"],
#                         "2":["LOGIN","CUID","NOM","PRENOM","NOM_COMPLET","DATE_CREATION","PROFIL","STATUT","DATE_DE_DERNIERE_CONNEXION","DATE_DESACTIVATION","LIMIT","RESOURCE"],
#                         "3":["LOGIN","CUID","NOM","PRENOM","NOM_COMPLET","DATE_CREATION","PROFIL","STATUT","DATE_DE_DERNIERE_CONNEXION","DATE_DESACTIVATION"]
#                         }
#         feuilles_utiles={ "1":["extraction_brute","extraction_precedente","sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC","politique_mot_de_passe"],
#                         "2":["DBA_USERS=>DBUDATA","extraction_precedente","sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC","politique_mot_de_passe"],
#                         "3":["Control 1","Control 3","Control 8","Control 1 N-1","Control 8 N-1","sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC","politique_mot_de_passe"]
#         }
#     # "Login AD","CUID","DATE_DEPART","NOM","PRENOMS","NOM_COMPLET"
        
#         if request.method == 'POST':
#             action=request.form['action']
#             # couche=request.form['couche']
#             # file = request.files['file']
#             formatage_feuilles_finale={}
#             formatage_colonnes_finale={}
#             data=request.json
#             couche=data.get(couche)
#             file=data.get(file)
#             print(data)



#             if action=='Enregistrer1':    
#                 for i in feuilles_utiles[request.form['couche']]:
#                     formatage_feuilles_finale[i]=request.form[i]
#                     for j in auto_sheet_prime1[1]:
#                         if couche == "APP":
#                             auto_colonne=[(c,rewriteextractionapp(file.name,j)) for c in colonnes_utiles]
#                         if couche == "BD":
#                             auto_colonne=[(c,rewriteextractionbd(file.name,j)) for c in colonnes_utiles]
#                     if couche == "OS":
#                         auto_colonne=[(c,rewriteextractionos(file.name,auto_sheet_prime1[1])) for c in colonnes_utiles]
#             if action=='Charger' and file:
                
#                 xl=pd.ExcelFile(file.filename)
#                 auto_sheet=[(i,rewritesheet(file.filename,[i])) for i in feuilles_utiles[request.form['couche']]]
#                 auto_sheet_prime1=[elt for elt in auto_sheet if elt[0] not in ["sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC","politique_mot_de_passe"]]
#                 auto_sheet_prime2=[elt for elt in auto_sheet if elt[0] in ["sortie_interne_OCI","sortie_externe","sortie_franchise","sortie_GNOC","politique_mot_de_passe"]]
#                 return render_template('upload.html',couche=couche, test_succes='Succès' if file else 'Echec',filename=file.filename,feuilles_utiles=feuilles_utiles,feuilles_excel=xl.sheet_names,colonnes_utiles=colonnes_utiles,auto_sheet_prime1=auto_sheet_prime1,auto_sheet_prime2=auto_sheet_prime2,formatage_feuilles_finale=formatage_feuilles_finale,formatage_colonnes_finale=formatage_colonnes_finale)
            
            
#         return render_template('upload.html',message="Aucun resultat")
#     except ValueError: 
#         return render_template('upload.html', test_succes='Echec')
    
@app.route('/validation', methods=['POST'])
# @login_required
@jwt_required()
def salle_attente():
    liste_validation = []
    controles = Controle.query.filter(and_(Controle.validation==False,Controle.date_validation==None)).all()
    for e in controles:
        x={'id': e.idcontrole,'couche':e.idcouche,'type':e.type,'population':e.population_found,'echantillonnage':e.echan_found,'filename':e.filename,'resultat':'P : '+str(e.nb_population if e.nb_population !=None else '_')+(' E : '+str(len(e.echan_found) if e.echan_found!=None else '_' ) if e.echan_found!=None else ""), 'date_realisation': e.date_realisation, 'validation':e.validation,'date_validation':e.validation, 'commentaire':e.commentaire,'id_resp':e.id_resp}
        datedebut=PSR.query.filter_by(idcontrole=e.idcontrole).first().date_debut
        x['datedebut']=datedebut
        datefin=PSR.query.filter_by(idcontrole=e.idcontrole).first().date_fin
        x['datefin']=datefin
        iduser=PSR.query.filter_by(idcontrole=e.idcontrole).first().iduser
        nom=Utilisateur.query.get(iduser).nom
        prenom=Utilisateur.query.get(iduser).prenom
        x['effectue_par']=nom+' '+prenom
        liste_validation.append(x)
    return jsonify(liste_validation) 

@app.route('/postcontrole', methods=['POST','GET'])
# @login_required
def postControle():
    if request.method == 'POST':
        idcontrole=request.json.get('idcontrole')
        id_login=request.json.get('id_resp')
        id_resp=Utilisateur.query.filter_by(id_login=id_login).first().iduser
        commentaire=request.json.get('commentaire')
        validation=request.json.get('validation')
        a=Controle.query.get(idcontrole)
        if validation=='1':
            a.validation=True
        a.id_resp=id_resp
        if commentaire!="":
            a.commentaire=commentaire
        a.date_validation=datetime.now()
        db.session.commit()
        return jsonify({'message':'succes'})
    return  jsonify({'message':'echec'})
@cross_origin()
# @login_required
@app.route('/gethistorique', methods=['GET', 'POST'])
@jwt_required()
def getHistorique():
    if request.method == 'POST':
        liste_historiques=[]
        type=request.json.get('type')
        if type!='tout':
            controles = Controle.query.filter(and_(Controle.type==type,Controle.date_validation.isnot(None))).all()
        else:
            controles = Controle.query.filter(Controle.date_validation.isnot(None)).all()
        for e in controles:
            x={'id': e.idcontrole,'couche':e.idcouche,'type':e.type,'population':e.population_found,'echantillonnage':e.echan_found,'filename':e.filename,'resultat':'P : '+str(e.nb_population if e.nb_population !=None else '_')+(' E : '+str(len(e.echan_found) if e.echan_found!=None else '_' ) if e.echan_found!=None else ""), 'date_realisation': e.date_realisation, 'validation':e.validation,'date_validation':e.date_validation, 'commentaire':e.commentaire,'id_resp':e.id_resp}
            datedebut=PSR.query.filter_by(idcontrole=e.idcontrole).first().date_debut
            x['datedebut']=datedebut
            datefin=PSR.query.filter_by(idcontrole=e.idcontrole).first().date_fin
            x['datefin']=datefin
            iduser=PSR.query.filter_by(idcontrole=e.idcontrole).first().iduser
            nom=Utilisateur.query.get(iduser).nom
            prenom=Utilisateur.query.get(iduser).prenom
            x['effectue_par']=nom+' '+prenom
            nomR=Utilisateur.query.get(e.id_resp).nom
            prenomR=Utilisateur.query.get(e.id_resp).prenom
            if nomR and prenomR:
                x['valide_par']=nomR+' '+prenomR
            else : 
                x['valide_par']="Inconnu"
            liste_historiques.append(x)
        return jsonify(liste_historiques) 


@cross_origin()
# @login_required
@app.route('/signup', methods=['GET', 'POST'])
def signup():
    message = None
    if request.method == 'POST':
        username = generate_username()
        existing_user = Authentification.query.filter_by(login=username).first()
        while  existing_user:
            username = generate_username()
        password = generate_password()
        # print(username,password)
        hashed_password = generate_password_hash(password)
    
       
        idlogin=int(request.json.get('idadmin'))
        idadmin=Administrateur.query.filter_by(id_login=idlogin).first().idadmin
        nom = request.json.get('nom').strip()
        prenom = request.json.get('prenom').strip()
        email = request.json.get('email').strip()
        telephone = request.json.get('telephone').strip()
        departement=request.json.get('departement').strip()
        role=request.json.get('role')
        existing_email = Utilisateur.query.filter_by(email=request.json.get('email').strip()).first()
        existing_telephone = Utilisateur.query.filter_by(telephone=request.json.get('telephone').strip()).first()
        if  existing_email or existing_telephone:
            return jsonify({'message':'echec'})  
        #envoi des accèspar mail
        # if (send_mail(email=email,template_mail='access_mail.html',msg_title=f'Identifiants de {nom} {prenom}',msg_body=f'Login : {username}\nPassword : {password}',msg_success='Compte créé avec succès. Les identifiants ont été envoyé par mail.', msg_error='Erreur survenue')):
        if (send_mail(email=email,template_mail='access_mail.html',
                      msg_title='[AccessCheck] Votre Compte a été Créé',
                      msg_body1=f"Cher(e) {prenom},\n\nNous avons le plaisir de vous informer que votre compte a été créé avec succès sur la plateforme AccessCheck. Vous trouverez ci-dessous vos informations d'identification :\n• Identifiant : {username}\n• Mot de passe temporaire : {password}\nVeuillez noter que lors de votre première connexion, le système vous demandera de changer ce mot de passe pour des raisons de sécurité.",
                      msg_body2=f"\nNous vous remercions d'avoir choisi AccessCheck, et notre équipe reste à votre disposition pour toute assistance supplémentaire.\nCordialement,\nL'équipe AccessCheck",
                      link_reset='',
                      msg_success='Compte créé avec succès. Les identifiants ont été envoyé par mail.',
                      msg_error='Erreur survenue')):
             #enregistrement des identifiant dans la base de donnée
            auth=Authentification(username,hashed_password)
            db.session.add(auth)
            db.session.commit()
            utilisateur=Utilisateur(id_login=auth.id_login,idadmin=idadmin,nom=nom,prenom=prenom,telephone=telephone,departement=departement,email=email,role=role)
            db.session.add(utilisateur)
            db.session.commit()
            print('Compte créé avec succès')
            return jsonify({'message':'succes'})
        else:
            return jsonify({'message':'bad connection'})  
    return jsonify({'message':'echec'})
@cross_origin()
# @login_required
@app.route('/changermdp/<int:id>',methods=['GET', 'POST'])
def change_mdp(id):
    user = Authentification.query.filter_by(id_login=id).first()
    message=None
    if request.method == 'POST':
        if check_password_hash(user.password,request.json.get('opasswordInput')): 
            if request.json.get('passwordInput').strip() != request.json.get('opasswordInput'):
                if request.json.get('passwordInput').strip()==request.json.get('cpasswordInput').strip():
                    password = request.json.get('passwordInput').strip()
                    hashed_password = generate_password_hash(password)
                    user.password = hashed_password
                    user.status=True
                    db.session.commit()
                    # return redirect('/welcome')
                    return jsonify({'message':'succes', 'next_step':'/welcome'})
                else:
                    message='Mots de passe différents'
                    return jsonify({'message':message,'next_step':f'/change_password/{id}'})
                    # return redirect('/reset_password/'+str(token))
            else:
                message='Le nouveau password doit être différent de l\'ancien password'
                return jsonify({'message':message,'next_step':f'/change_password/{id}'})
        else:
            message= message+' et ancien mot de passe incorrect.' if message != None else 'Ancien mot de passe incorrect.'
    return jsonify({'message':message,'next_step':f'/change_password/{id}'})
    # return render_template('firstconn.html',id=id,message=message)  
def check_token(token):
 # Décoder le token pour obtenir ses informations
    token_info = decode_token(token)
    # Récupérez la date d'expiration du token
    expiration_timestamp = token_info['exp']
    print(token_info)
    # Convertissez la date d'expiration en objet datetime
    expiration_datetime = datetime.utcfromtimestamp(expiration_timestamp)
    # Obtenez l'heure actuelle
    current_datetime = datetime.utcnow()
    # Comparez la date d'expiration avec l'heure actuelle
    if current_datetime > expiration_datetime:
        return False
    else:
        return True

@app.route('/login', methods=['GET', 'POST'])
@cross_origin()
def login():
    message = None
    if request.method == 'POST':
        # username = request.form['username'].strip()
        # password = request.form['password'].strip()
        # print(jwt.decode(session_tokens.get('BSEL6846'),verify=False))
        # print(jwt.decode(token, verify=False))
        username = request.json.get('usernameInput').strip()
        password = request.json.get('passwordInput').strip()
        auth = Authentification.query.filter_by(login=username).first()
        if auth and check_password_hash(auth.password, password):
            if  session_tokens.get(username) is not None  :
                # return jsonify({'message':'Cet utilisateur est déjà connecté','next_step':'/signin'})
            # elif check_token(session_tokens.get(username))==False:
                del session_tokens[username]
                save_session_tokens(session_tokens)
            #     print('supprimé token')
            auth_id=auth.id_login
            auth_username= auth.login
            # Marquer l'utilisateur comme connecté
            # auth.active_session = True
            # db.session.commit()
            # login_user(auth,remember=True,duration=timedelta(hours=4))
            access_token = create_access_token(identity=username)
            refresh_token = create_refresh_token(identity=username)
            session_tokens[username]=access_token
            session['username']=username
            save_session_tokens(session_tokens)
            if(Utilisateur.query.filter_by(id_login=auth.id_login).first() is not None):                                       
                role=Utilisateur.query.filter_by(id_login=auth.id_login).first().role
                name=Utilisateur.query.filter_by(id_login=auth.id_login).first().nom+' '+Utilisateur.query.filter_by(id_login=auth.id_login).first().prenom
            if(Administrateur.query.filter_by(id_login=auth.id_login).first() is not None):          
                role='admin'
                name=Administrateur.query.filter_by(id_login=auth.id_login).first().nom+' '+Administrateur.query.filter_by(id_login=auth.id_login).first().prenom          
            if auth.status==False:
                # return redirect(f'/changermdp/{user.id_login}')
                return jsonify({'message':"succes",'logged_in': True,'auth_id':auth_id,'username':auth_username,'role':role,'name':name,'next_step':f'/change_password/{auth.id_login}',"access_token": access_token,"refresh_token": refresh_token})
            # return redirect('/welcome')
            return jsonify({'message':'succes','logged_in': True,'auth_id':auth_id,'username':auth_username,'role':role,'name':name,'next_step':'/welcome',"access_token": access_token,"refresh_token": refresh_token})
        else:
            message= 'Username ou Password incorrect'
    # return render_template('login.html',message=message)
    return jsonify({'message':message, 'next_step':'/signin'})
@cross_origin()    
@app.route('/refresh', methods=['POST'])
@jwt_required(refresh=True)
def refresh():
    current_user = get_jwt_identity()
    print('ok')
    new_access_token = create_access_token(identity=current_user)
    active_tokens.add(new_access_token)
    return jsonify({"access_token": new_access_token})
# @cross_origin() 
# @app.after_request
# def refresh_expiring_jwts(response):
#     try:
#         exp_timestamp = get_jwt()["exp"]
#         now = datetime.now(timezone.utc)
#         target_timestamp = datetime.timestamp(now + timedelta(minutes=30))
#         if target_timestamp > exp_timestamp:
#             print('ok-----')
#             access_token = create_access_token(identity=get_jwt_identity())
#             data = response.get_json()
#             if type(data) is dict:
#                 data["access_token"] = access_token 
#                 response.data = json.dumps(data)
#         return response
#     except (RuntimeError, KeyError):
#         # Case where there is not a valid JWT. Just return the original respone
#         print('token expiré')
#         return response

# @app.route('/protected', methods=['GET'])
# @jwt_required()
# def protected_route():
#     user_name = get_jwt_identity()
#     return jsonify(message=f'User {user_name} accessed the protected route.')



@cross_origin()
@app.route('/welcome')
def welcome():
    if 'username' in session:
        auth=Authentification.query.filter_by(id_login=session['auth_id']).first()
        return render_template('welcome.html',auth=auth)
        # return f'Welcome, {session["username"]}!'
    return redirect('/login')

@cross_origin()
@app.route('/logout',methods=['POST'])
@jwt_required()
def logout():
    # print(session)
    # auth2=Authentification.query.get(int(session['auth_id']))
    # auth2.active_session=False
    # auth = current_user
    # # auth.active_session = False
    # db.session.commit()
    # logout_user()
    # return redirect('/login')
    # jti = get_jwt_identity()["jti"]
    # active_tokens.discard(jti)
    # print(session)
    current_token = request.headers.get('Authorization').replace('Bearer ', '')
    current_user=get_jwt_identity()
    if current_token in session_tokens.values():
        del session_tokens[current_user]
        save_session_tokens(session_tokens)
        response = jsonify({"msg": "logout successful"})
        unset_jwt_cookies(response)
    dossierSupprimer=f'saved/{current_user}'
    if shutil.os.path.exists(dossierSupprimer):
        # Vérifie si le dossier existe
        if shutil.os.path.isdir(dossierSupprimer):
            # Vérifie si c'est un dossier (et non un fichier)
            try:
                shutil.rmtree(dossierSupprimer)
                print(f"Dossier '{dossierSupprimer}' et son contenu ont été supprimés avec succès.")
            except OSError as e:
                print(f"Erreur lors de la suppression du fichier : {e}")
    # return response
        return jsonify({'message':'succes','next_step':'/signin'})
    else:
        return jsonify({'message':'succes','next_step':'/signin'})


@cross_origin()
@app.route('/forgot_password', methods=['GET', 'POST'])
def forgot_password():
    message=None
    if request.method == 'POST':
        # email = request.form['email'].strip()
        email = request.json.get('emailInput').strip()

        user0 = Utilisateur.query.filter_by(email=email).first()
        if user0==None:
            user0 = Administrateur.query.filter_by(email=email).first()
          
        user=Authentification.query.filter_by(id_login=user0.id_login).first() if user0 else None

        if user  :
            if  user.status==False:
                message= "Désolé vous ne pouvez pas réinitialiser de mot de passe à votre première connexion!"
                return jsonify({'message':message, 'next_step':'/forgot_password'})
            token = serializer.dumps(user.id_login)
            # Envoyer l'e-mail contenant le lien de réinitialisation avec le token
            reset_link = f"{app.config['IP_SERVER_FRONT']}/reset_password/{token}"  # Remplacez par votre propre lien de réinitialisation
            msg_success=f'{token} Un courriel a été envoyé à votre adresse électronique avec des instructions pour réinitialiser votre mot de passe.'
            msg_error="Aucun utilisateur avec cette adresse e-mail n'a été trouvé."
            if(send_mail(email=email,template_mail='email_reset.html',
                         msg_title='[AccessCheck] Réinitialisation de mot de passe',
                         msg_body1=f"Cher(e) utilisateur(trice) d'AccessCheck,\n\nNous avons bien reçu votre demande de réinitialisation de mot de passe pour votre compte AccessCheck. Votre sécurité est notre priorité, et nous sommes heureux de vous aider à rétablir l'accès à votre compte en toute sécurité.\nVeuillez suivre les étapes ci-dessous pour réinitialiser votre mot de passe :\n1. Cliquez sur le lien suivant pour accéder à la page de réinitialisation de mot de passe : ",
                         msg_body2=f"2. Vous serez redirigé(e) vers une nouvelle page \n3. Ensuite, vous pourrez définir un nouveau mot de passe sécurisé pour votre compte. Assurez-vous que votre nouveau mot de passe respecte les critères de sécurité suivants :\n\t• Au moins 8 caractères de longAu moins une lettre majuscule\n\t• Au moins une lettre minuscule\n\t• Au moins un chiffre\n\t• Au moins un caractère spécial (par exemple, !, @, #, $, %, etc.)\n4. Confirmez votre nouveau mot de passe en le saisissant à nouveau.\nUne fois que vous avez défini un nouveau mot de passe conforme aux exigences, cliquez sur 'Confirmer'\n\nNous vous rappelons qu'il est essentiel de garder votre mot de passe confidentiel et de ne le partager avec personne.\nAccessCheck ne vous demandera jamais de divulguer votre mot de passe par e-mail ni par téléphone.\n\nNous vous remercions de votre confiance en AccessCheck.\nCordialement,\nL'équipe AccessCheck",
                         link_reset=reset_link,
                         msg_success=msg_success,
                         msg_error=msg_error)):
            
            # msg = Message('Password Reset', sender=app.config['MAIL_USERNAME'] , recipients=[email])
            # msg.body = f'Click the following link to reset your password: {reset_link}'
            # mail.send(msg)

                message='Un courriel a été envoyé à votre adresse électronique avec des instructions pour réinitialiser votre mot de passe.'
                return jsonify({'message':message, 'next_step':'/forgot_password'})
            else :
                return jsonify({'message':'bad connection'})
        else:
            message= "Aucun utilisateur avec cette adresse e-mail n'a été trouvé."

    return jsonify({'message':message, 'next_step':'/forgot_password'})

@app.route('/reset_password/<token>', methods=['GET', 'POST'])
def reset_password(token):
    message=None
    try:
        user_id = serializer.loads(token, max_age=600)  # 15 minutes expiration
        user = Authentification.query.get(user_id)
    except SignatureExpired:
        message='Le lien de reinitialisation de mot de passe a expiré.Veuillez reprendre le processus.'
        return jsonify({'message':message,'next_step':'/forgot_password'})
    if request.method == 'POST':
        if request.json.get('passwordInput').strip()==request.json.get('cpasswordInput').strip():
            password = request.json.get('passwordInput').strip()
            hashed_password = generate_password_hash(password)
            user.password = hashed_password
            db.session.commit()
            message='succes'
            # return redirect('/login')

            return jsonify({'message':message, 'next_step':'/signin'})
        else:
            message='Mots de passe différents'
            # return redirect('/reset_password/'+str(token))

    return jsonify({'message':message,'next_step':'/reset_password/:token'})
    # return render_template('reset_password.html', token=token,message=message)

#utilisateur 
@app.route('/user/liste')
# @login_required
def liste_utilisateurs():
    utilisateurs = Utilisateur.query.all()
    liste_users=[{'id':e.iduser,'login':Authentification.query.get(e.id_login).login,'nom':e.nom,'prenom':e.prenom,'telephone':e.telephone,'email':e.email,'departement':e.departement,'role':e.role} for e in utilisateurs]
    return jsonify(liste_users)
# @login_required
@app.route('/user/<int:id>', methods=['GET', 'POST'])
def get_user(id):
    utilisateur = Utilisateur.query.get(id)
    data={'id':utilisateur.iduser,'nom':utilisateur.nom,'prenom':utilisateur.prenom,'telephone':utilisateur.telephone,'email':utilisateur.email,'departement':utilisateur.departement,'role':utilisateur.role},
    return jsonify(data)

@app.route('/user/modifier/<int:id>', methods=['GET', 'POST'])
def modifier_utilisateur(id):
    utilisateur = Utilisateur.query.get(id)
    old_email=utilisateur.email
    old_telephone=utilisateur.telephone
    if request.method == 'POST':
        utilisateur.nom = request.json.get('nom').strip()
        utilisateur.prenom = request.json.get('prenom').strip()
        utilisateur.email = request.json.get('email').strip()
        utilisateur.telephone = request.json.get('telephone').strip()
        utilisateur.departement = request.json.get('departement').strip()
        utilisateur.role = request.json.get('role').strip()
        # existing_email = ()
        # existing_telephone =( )
        # if not  (old_email!=request.json.get('email').strip() and old_telephone!=request.json.get('telephone').strip()):
        #     return jsonify({'message':'echec'})     
        db.session.commit()
       
        return jsonify({'message':'succes'})
    return jsonify({'message':'echec'})

@app.route('/user/supprimer/<int:id>', methods=['POST'])
def supprimer_utilisateur(id):
    utilisateur = Utilisateur.query.get(id)
    # auth=Authentification.query.filter_by(id_login=utilisateur.id_login).first()
    controles=Controle.query.filter_by(id_resp=id).all()
    for i in controles:
        if i:
            psr=PSR.query.filter_by(idcontrole=i.idcontrole).all()
            for e in psr:
                if e:
                    db.session.delete(e)
            db.session.delete(i)
    db.session.delete(utilisateur)
    db.session.commit()
    return jsonify({'message':'succes'})

#administrateur 
@app.route('/admins/liste')
def liste_admins():
    administrateur = Administrateur.query.all()
    liste_admins=[{'id':e.idadmin,'login':Authentification.query.get(e.id_login).login,'nom':e.nom,'prenom':e.prenom,'telephone':e.telephone,'email':e.email} for e in administrateur]
    return jsonify(liste_admins)

@app.route('/admins/<int:id>', methods=['GET', 'POST'])
def get_admin(id):
    administrateur = Administrateur.query.get(id)
    data={'id':administrateur.idadmin,'nom':administrateur.nom,'prenom':administrateur.prenom,'telephone':administrateur.telephone,'email':administrateur.email},
    return jsonify(data)

@app.route('/admins/modifier/<int:id>', methods=['GET', 'POST'])
def modifier_admin(id):
    administrateur = Administrateur.query.get(id)
    if request.method == 'POST':
        administrateur.nom = request.json.get('nom').strip()
        administrateur.prenom = request.json.get('prenom').strip()
        administrateur.email = request.json.get('email').strip()
        administrateur.telephone = request.json.get('telephone').strip()
        db.session.commit()
       
        return jsonify({'message':'succes'})
    return jsonify({'message':'echec'})

@app.route('/admins/supprimer/<int:id>', methods=['POST'])
def supprimer_admin(id):
    administrateur = Administrateur.query.get(id)
    # auth=Authentification.query.filter_by(id_login=utilisateur.id_login).first()
    db.session.delete(administrateur)
    db.session.commit()
    return jsonify({'message':'succes'})

@cross_origin()
@app.route('/admins/ajouter', methods=['GET', 'POST'])
def addAdmins():
    message = None
    if request.method == 'POST':
        username = generate_username()
        existing_user = Authentification.query.filter_by(login=username).first()
        while  existing_user:
            username = generate_username()
        password = generate_password()
        # print(username,password)
        hashed_password = generate_password_hash(password)
        nom = request.json.get('nom').strip()
        prenom = request.json.get('prenom').strip()
        email = request.json.get('email').strip()
        telephone = request.json.get('telephone').strip()
        
        #envoi des accèspar mail
        if (send_mail(email=email,template_mail='access_mail.html',
                      msg_title='[AccessCheck] Votre Compte a été Créé',
                      msg_body1=f"Cher(e) {prenom},\n\nNous avons le plaisir de vous informer que votre compte a été créé avec succès sur la plateforme AccessCheck. Vous trouverez ci-dessous vos informations d'identification :\n• Identifiant : {username}\n• Mot de passe temporaire : {password}\nVeuillez noter que lors de votre première connexion, le système vous demandera de changer ce mot de passe pour des raisons de sécurité.",
                      msg_body2=f"\nNous vous remercions d'avoir choisi AccessCheck, et notre équipe reste à votre disposition pour toute assistance supplémentaire.\nCordialement,\nL'équipe AccessCheck",
                      link_reset='',
                      msg_success='Compte créé avec succès. Les identifiants ont été envoyé par mail.',
                      msg_error='Erreur survenue')):
        # if (send_mail(email=email,template_mail='access_mail.html',msg_title=f'Identifiants de l\'administrateur {nom} {prenom}',msg_body=f'login :{username}\npassword : {password}',msg_success='Compte créé avec succès. Les identifiants ont été envoyé par mail.', msg_error='Erreur survenue')):
             #enregistrement des identifiant dans la base de donnée
            auth=Authentification(username,hashed_password)
            db.session.add(auth)
            db.session.commit()
            #idadmin doit etre tiré de la session
            administrateur=Administrateur(id_login=auth.id_login,nom=nom,prenom=prenom,telephone=telephone,email=email)
            db.session.add(administrateur)
            db.session.commit()
            print('Compte créé avec succès')
            return jsonify({'message':'succes'})
        else:
            return jsonify({'message':'bad connection'})
    return jsonify({'message':'echec'})



@app.route('/strag_echan/liste', methods=['GET', 'POST'])
def liste_strag_echan():
    strag_echans = StrategieDEchantillonnage.query.all()
    liste_strag_echan=[{'id':e.idsechan,'libele':e.libele,'plages':e.plages} for e in strag_echans]    
    return jsonify(liste_strag_echan)
@app.route('/strag_echan/<int:id>', methods=['GET', 'POST'])
def get_echan(id):
    strag_echan = StrategieDEchantillonnage.query.get(id)
    data={'id':strag_echan.idsechan,'libele':strag_echan.libele,'plages':strag_echan.plages},
    return jsonify(data)

@app.route('/strag_echan/ajouter', methods=['GET', 'POST'])
def plage():
    if request.method == 'POST':
        libele = request.json.get('libele')
        plages=request.json.get('plages')
        idlogin=int(request.json.get('idadmin'))
        idadmin=Administrateur.query.filter_by(id_login=idlogin).first().idadmin
        strategy = StrategieDEchantillonnage(idadmin=idadmin,libele=libele, plages=plages)
        db.session.add(strategy)
        db.session.commit()
        
        return jsonify({'message':'succes'})
    
    return jsonify({'message':'echec'})
    
    # return render_template('form.html')

@app.route('/strag_echan/modifier/<int:id>', methods=['GET', 'POST'])
def modifier_strag_echan(id):
    strategy = StrategieDEchantillonnage.query.get(id)
    if request.method == 'POST':
        strategy.libele=request.json.get('libele').strip()
        strategy.plages=request.json.get('plages')
        print(strategy.plages)
        db.session.commit()    
        return jsonify({'message':'succes'})
    return jsonify({'message':'echec'})
@app.route('/strag_echan/supprimer/<int:id>', methods=['GET', 'POST'])
def supprimer_strag_echan(id):
    strag_echan = StrategieDEchantillonnage.query.get(id)
    # auth=Authentification.query.filter_by(id_login=utilisateur.id_login).first()
    db.session.delete(strag_echan)
    db.session.commit()
    return   jsonify({'message':'succes'})

#stratégie de mot de passe
@app.route('/strag_mdp/liste',methods=['GET'])
def liste_strag_mdp():
    strag_mdps = StrategieDeMdp.query.all()
    liste_strag_mdp=[{'id':strag_mdp.idsmdp,'libele':strag_mdp.libele,'length':strag_mdp.length,'complexite':strag_mdp.complexite,'lifetime':strag_mdp.lifetime,'histo_mdp':strag_mdp.histo_mdp,'nb_tentative':strag_mdp.nb_tentative,'expirable': 'true' if strag_mdp.expirable==True else 'false'} for strag_mdp in strag_mdps]
    return jsonify(liste_strag_mdp)

@app.route('/strag_mdp/ajouter', methods=['GET', 'POST'])
def ajouter_strag_mdp():
    if request.method == 'POST':
        idlogin=int(request.json.get('idadmin'))
        idadmin=Administrateur.query.filter_by(id_login=idlogin).first().idadmin
        strag_mdp=StrategieDeMdp(idadmin=idadmin,libele=request.json.get('libele').strip(),length=request.json.get('length'),complexite=request.json.get('complexite'),lifetime=request.json.get('lifetime'),histo_mdp=request.json.get('histo_mdp'),nb_tentative=request.json.get('nb_tentative'),expirable=True if request.json.get('expirable')=="true" else False)
        db.session.add(strag_mdp)
        db.session.commit()
        return jsonify({"message":"succes"})
    return jsonify({"message":"echec"})
@app.route('/strag_mdp/<int:id>', methods=['GET', 'POST'])
def get_mdp(id):
    strag_mdp = StrategieDeMdp.query.get(id)
    data={'id':strag_mdp.idsmdp,'libele':strag_mdp.libele,'length':strag_mdp.length,'complexite':strag_mdp.complexite,'lifetime':strag_mdp.lifetime,'histo_mdp':strag_mdp.histo_mdp,'nb_tentative':strag_mdp.nb_tentative,'expirable': 'true' if strag_mdp.expirable==True else 'false'},
    return jsonify(data)
@app.route('/strag_mdp/modifier/<int:id>', methods=['GET', 'POST'])
def modifier_strag_mdp(id):
    strag_mdp = StrategieDeMdp.query.get(id)
    if request.method == 'POST':
        strag_mdp.libele = request.json.get('libele').strip()
        strag_mdp.length = request.json.get('length')
        strag_mdp.complexite = request.json.get('complexite')
        strag_mdp.lifetime = request.json.get('lifetime')
        strag_mdp.histo_mdp = request.json.get('histo_mdp')
        strag_mdp.nb_tentative = request.json.get('nb_tentative')
        strag_mdp.expirable = True if request.json.get('expirable')=='true' else False
        db.session.commit()
       
        return jsonify({"message":"succes"})
    jsonify({"message":"echec"})

@app.route('/strag_mdp/supprimer/<int:id>', methods=['POST'])
def supprimer_strag_mdp(id):
    strag_mdp = StrategieDeMdp.query.get(id)
    # auth=Authentification.query.filter_by(id_login=utilisateur.id_login).first()
    db.session.delete(strag_mdp)
    db.session.commit()
    return jsonify({"message":"succes"})

# Fonction de suppression des historiques
def supprimer_historiques():
    # Supprimer les controles enregistrés il y a 14 jours ou plus
    historiques_a_supprimer = Controle.query.filter((datetime.now()>Controle.date_validation + timedelta(days=14)) ).all()

    for histo in historiques_a_supprimer: 
        try:
            os.remove(os.path.join(app.config['UPLOAD_FOLDER'], histo.filename))
        except FileNotFoundError:
            print(f"Le fichier {os.path.join(app.config['UPLOAD_FOLDER'], histo.filename)} n'a pas été trouvé.")
        except Exception as e:
            print(f"Une erreur est survenue : {e}")
        finally:
            db.session.delete(PSR.query.filter_by(idcontrole=histo.idcontrole).first())
            db.session.delete(histo)
    db.session.commit()

    # print(historiques_a_supprimer)

    print("Historiques supprimés !")




if __name__ == "__main__":
    app.debug=True
    app.run(host='0.0.0.0')