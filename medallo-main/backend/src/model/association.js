import { doctorModel ,doctoraddressvalueModel ,doctorcontactModel ,doctorscheduleModel, doctorspecialitiesModel} from "./index.js";


doctorModel.hasOne(doctoraddressvalueModel, { foreignKey: 'doctor_id' });
doctoraddressvalueModel.belongsTo(doctorModel, { foreignKey: 'doctor_id' });

doctorModel.hasOne(doctorspecialitiesModel, { foreignKey: 'doctorId' });
doctorspecialitiesModel.belongsTo(doctorModel, { foreignKey: 'doctorId' });

doctorModel.hasOne(doctorcontactModel, { foreignKey: 'doctorId' });
doctorcontactModel.belongsTo(doctorModel, { foreignKey: 'doctorId' });

doctorcontactModel.hasOne(doctorscheduleModel,{foreignKey:'doctorContactId'});
doctorscheduleModel.belongsTo(doctorcontactModel,{foreignKey:'doctorContactId'})
